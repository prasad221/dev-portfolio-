import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { PostMetadata } from "@/lib/cms";

export default function BlogCard({ post }: { post: PostMetadata }) {
  return (
    <article className="p-6 rounded-2xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-sm transition flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-3 text-xs text-slate-500 mb-2.5">
          <span>{post.date}</span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {post.readTime}
          </span>
        </div>

        <Link href={`/blog/${post.slug}`}>
          <h3 className="text-lg font-bold text-slate-900 hover:text-blue-600 transition">
            {post.title}
          </h3>
        </Link>

        <p className="text-sm text-slate-600 mt-2 line-clamp-2 leading-relaxed">
          {post.excerpt}
        </p>
      </div>

      <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600"
            >
              #{tag}
            </span>
          ))}
        </div>

        <Link
          href={`/blog/${post.slug}`}
          className="text-xs font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
        >
          <span>Read</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
