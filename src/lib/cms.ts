import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const contentDirectory = path.join(process.cwd(), 'content');

export interface ProjectMetadata {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  featured?: boolean;
  githubUrl?: string;
  demoUrl?: string;
  thumbnail?: string;
}

export interface Project extends ProjectMetadata {
  content: string;
  contentHtml: string;
}

export interface PostMetadata {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  readTime: string;
}

export interface Post extends PostMetadata {
  content: string;
  contentHtml: string;
}

export async function markdownToHtml(markdown: string): Promise<string> {
  const result = await remark().use(html, { sanitize: false }).process(markdown);
  return result.toString();
}

// ---------------- PROJECTS CMS ----------------
export function getAllProjects(): ProjectMetadata[] {
  const projectsDir = path.join(contentDirectory, 'projects');
  if (!fs.existsSync(projectsDir)) return [];

  const fileNames = fs.readdirSync(projectsDir);
  const projects = fileNames
    .filter((file) => file.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(projectsDir, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data } = matter(fileContents);

      return {
        slug,
        title: data.title || slug,
        description: data.description || '',
        date: data.date || '',
        tags: data.tags || [],
        featured: Boolean(data.featured),
        githubUrl: data.githubUrl || '',
        demoUrl: data.demoUrl || '',
        thumbnail: data.thumbnail || '',
      } as ProjectMetadata;
    });

  return projects.sort((a, b) => (new Date(b.date).getTime() - new Date(a.date).getTime()));
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const fullPath = path.join(contentDirectory, 'projects', `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  const contentHtml = await markdownToHtml(content);

  return {
    slug,
    title: data.title || slug,
    description: data.description || '',
    date: data.date || '',
    tags: data.tags || [],
    featured: Boolean(data.featured),
    githubUrl: data.githubUrl || '',
    demoUrl: data.demoUrl || '',
    thumbnail: data.thumbnail || '',
    content,
    contentHtml,
  };
}

// ---------------- BLOG / ARTICLES CMS ----------------
export function getAllPosts(): PostMetadata[] {
  const blogDir = path.join(contentDirectory, 'blogs');
  if (!fs.existsSync(blogDir)) return [];

  const fileNames = fs.readdirSync(blogDir);
  const posts = fileNames
    .filter((file) => file.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(blogDir, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data } = matter(fileContents);

      return {
        slug,
        title: data.title || slug,
        excerpt: data.excerpt || '',
        date: data.date || '',
        tags: data.tags || [],
        readTime: data.readTime || '3 min read',
      } as PostMetadata;
    });

  return posts.sort((a, b) => (new Date(b.date).getTime() - new Date(a.date).getTime()));
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const fullPath = path.join(contentDirectory, 'blogs', `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  const contentHtml = await markdownToHtml(content);

  return {
    slug,
    title: data.title || slug,
    excerpt: data.excerpt || '',
    date: data.date || '',
    tags: data.tags || [],
    readTime: data.readTime || '3 min read',
    content,
    contentHtml,
  };
}
