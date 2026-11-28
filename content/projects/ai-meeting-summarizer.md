---
title: "AI Meeting Transcriber & Action Item Generator"
description: "LLM-driven SaaS application parsing recorded audio & transcripts into concise decision summaries and Jira-ready tasks."
date: "2026-11-01"
tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel AI SDK", "OpenAI"]
featured: true
githubUrl: "https://github.com/example/ai-meeting-summarizer"
demoUrl: "https://meeting-summarizer.vercel.app"
thumbnail: "ai-preview.png"
---

## Overview

Designed to eliminate post-meeting documentation fatigue. Upload raw meeting transcripts or connect calendar events to extract structured meeting minutes within seconds.

### Key Capabilities

1. **Intelligent Speaker Diarization**: Separates conversational participants and maps statements accurately.
2. **Action Item Extraction**: Recognizes commitments made during calls and generates assignable task items.
3. **Executive Summary Mode**: Produces 3-bullet summaries for engineering leaders and stakeholders.
4. **Vercel Edge Streaming**: Implements real-time text streaming using `@ai-sdk/react`.

### Tech Stack Highlights

- **Framework**: Next.js 14 App Router
- **AI Core**: GPT-4o via Vercel AI SDK
- **Database & Auth**: Supabase PostgreSQL & Auth
- **Hosting**: Vercel Serverless Edge Runtime
