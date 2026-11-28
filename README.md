# Developer Portfolio with Markdown CMS

A clean, modern Developer Portfolio and Technical Blog built with **Next.js 14 (App Router)**, **Tailwind CSS**, and a **File-Based Markdown CMS** ready for one-click deployment to **Vercel**.

## Features

- **File-based Git CMS**: Manage Projects and Blog posts simply by adding `.md` files in `content/projects` and `content/blogs`.
- **Dynamic Routing**: Automatic `/projects/[slug]` and `/blog/[slug]` static page generation.
- **Fast & SEO Optimized**: Instant page transitions, OpenGraph metadata, and zero external database latency.
- **Developer Focus**: Clean typography, code block syntax styling, responsive layout, and mobile-friendly navigation.

## Project Structure

```
dev-portfolio/
├── content/
│   ├── projects/          # Markdown CMS for projects
│   │   ├── algo-trading-scanner.md
│   │   └── ai-meeting-summarizer.md
│   └── blogs/             # Markdown CMS for articles
│       ├── building-scalable-nextjs-apps.md
│       └── mastering-clean-architecture.md
├── src/
│   ├── app/
│   │   ├── page.tsx       # Landing page (Hero, Skills, Featured Projects, Recent Posts)
│   │   ├── layout.tsx     # Base layout (Navbar + Footer)
│   │   ├── projects/      # /projects & /projects/[slug]
│   │   └── blog/          # /blog & /blog/[slug]
│   ├── components/        # Reusable UI widgets
│   └── lib/
│       └── cms.ts         # Markdown reader & HTML parser
```

## How to Add Content (CMS)

### Add a New Project
Create a new file in `content/projects/<your-project-slug>.md`:

```markdown
---
title: "Distributed Task Queue Scheduler"
description: "High-throughput asynchronous job executor using Redis and Celery."
date: "2026-11-28"
tags: ["Python", "Redis", "Docker", "FastAPI"]
featured: true
githubUrl: "https://github.com/yourusername/task-queue"
demoUrl: "https://task-queue.example.com"
---

## Overview
Write your project details, architecture, and results in standard Markdown here.
```

### Add a New Blog Post
Create a new file in `content/blogs/<your-post-slug>.md`:

```markdown
---
title: "Understanding Microservices Event Streams"
excerpt: "How Kafka and event sourcing decouple high-volume transactional systems."
date: "2026-11-28"
tags: ["Kafka", "System Design", "Microservices"]
readTime: "4 min read"
---

Your article content goes here...
```

## Running Locally

```bash
cd dev-portfolio
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploying to Vercel

1. Push this directory to your GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Developer Portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/dev-portfolio.git
   git push -u origin main
   ```
2. Go to [Vercel](https://vercel.com) and click **"Add New" -> "Project"**.
3. Import your `dev-portfolio` repository.
4. Leave the Framework Preset as **Next.js**.
5. Click **Deploy**.
