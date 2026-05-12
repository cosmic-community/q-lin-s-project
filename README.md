# Q Lin's Project

![App Preview](https://imgix.cosmicjs.com/https://imgix.cosmicjs.com/80ab9a70-4de7-11f1-9690-df5854985cf2-autopilot-photo-1488646953014-85cb44e25828-1778579211657.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern Next.js blog application powered by Cosmic CMS, featuring posts and author profiles.

## Features

- 📝 Dynamic blog posts with rich content
- 👤 Author profiles with bios and avatars
- 🖼️ Optimized images via imgix
- ⚡ Server-side rendering with Next.js 16
- 🎨 Beautiful, responsive Tailwind CSS design
- 🔍 SEO-friendly URLs

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a02f6edb4bc78a77bbd7ce2&clone_repository=6a02f76cb4bc78a77bbd7cfa)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: t"

### Code Generation Prompt

> Build a Next.js application for a website called "Q Lin's Project". The content is managed in Cosmic CMS with the following object types: authors, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic SDK](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites
- Bun installed
- Cosmic account with bucket access

### Installation

```bash
bun install
```

Create a `.env.local` file with your Cosmic credentials, then:

```bash
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all posts with author depth
const response = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This app uses two object types from your Cosmic bucket:
- **posts**: Blog posts with title, content, featured_image, and author
- **authors**: Author profiles with name, bio, and avatar

## Deployment Options

Deploy to Vercel or Netlify. Set the environment variables in your hosting platform.

<!-- README_END -->