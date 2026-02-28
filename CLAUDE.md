# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # Start development server
pnpm build        # Production build (also compiles content-collections)
pnpm start        # Start production server
pnpm lint         # Run ESLint
pnpm lint:fix     # Auto-fix ESLint issues
```

No test suite is configured in this project.

## Architecture

This is a **Next.js 16 personal portfolio** with a blog, using the App Router. The primary package manager is **pnpm**.

### Single Config File

**All portfolio content lives in one place**: `src/data/resume.tsx`. This exports a `DATA` object containing name, description, avatar, skills (with SVG icon components), navbar links, contact/social links, work history, education, projects, and hackathons. Customizing the portfolio means editing this file.

### App Routes

- `/` (`src/app/page.tsx`) — Portfolio homepage rendered as a series of sections (hero, about, work, education, skills, projects, hackathons, contact). Each section is either inlined or delegated to a `src/components/section/` component.
- `/blog` (`src/app/blog/page.tsx`) — Paginated blog list (5 posts/page, `?page=N` query param).
- `/blog/[slug]` (`src/app/blog/[slug]/page.tsx`) — Individual post with prev/next navigation and JSON-LD schema.

### Blog / Content Pipeline

Blog posts are `.mdx` files in `content/`. They are processed by **content-collections** (`content-collections.ts` at root), which:
1. Validates frontmatter via Zod schema (required: `title`, `publishedAt`, `summary`, `content`; optional: `updatedAt`, `author`, `image`)
2. Compiles MDX with `remarkGfm` and a custom `remarkCodeMeta` plugin (`src/lib/remark-code-meta.ts`)
3. Exposes `allPosts` from the `"content-collections"` virtual module

MDX component overrides are defined in `src/mdx-components.tsx` (custom `pre`→`CodeBlock`, `table`, `hr`, `code`, and `MediaContainer`).

Slugs are derived from the file path: `post._meta.path.replace(/\.mdx$/, "")`.

### Component Organization

- `src/components/magicui/` — Animated UI primitives: `BlurFade`, `BlurFadeText`, `FlickeringGrid`, `Dock`
- `src/components/section/` — Page section components that read from `DATA`: `WorkSection`, `ProjectsSection`, `HackathonsSection`, `ContactSection`
- `src/components/ui/` — Shadcn/UI primitives (Avatar, Badge, Button, Card, etc.) and `src/components/ui/svgs/` for technology logo SVG components
- `src/components/mdx/` — MDX rendering: `CodeBlock` (syntax-highlighted code blocks), `MediaContainer`

### Styling

TailwindCSS v4 with `@tailwindcss/postcss`. The `cn()` utility in `src/lib/utils.ts` combines `clsx` + `tailwind-merge`. Theme support via `next-themes` (default: light). Fonts: Geist (sans, `--font-sans`) and Geist Mono (`--font-mono`).

### Key Utilities

- `src/lib/utils.ts` — `cn()` for class merging, `formatDate()` for UTC-safe date formatting
- `src/lib/pagination.ts` — `paginate()` and `normalizePage()` helpers used by the blog list
- `next.config.mjs` — Wraps config with `withContentCollections()`; `withContentCollections` **must be the outermost plugin**
