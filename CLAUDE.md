# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start development server at http://localhost:3000
npm run build     # Production build (also runs TypeScript type checking)
npm start         # Run production server after build
npm run lint      # Run ESLint

npx tsc --noEmit  # Type-check without building
```

No automated test runner is set up. Testing is manual — see TESTING.md for test cases.

## Environment Variables

Copy `.env.local` and set one of:
- `ANTHROPIC_API_KEY` — Direct Anthropic API key (takes priority)
- `AI_GATEWAY_API_KEY` + `ANTHROPIC_BASE_URL` — AI gateway configuration

Restart the dev server after changing env vars.

## Architecture

Single-page Next.js 14 (App Router) application with one API route.

**Frontend** (`app/page.tsx`): Single client component managing all UI state — image upload, framework selection (`react` | `html`), code generation lifecycle, and error/progress display. Uses `localStorage` to track first-visit for the instructions modal.

**API Route** (`app/api/generate/route.ts`): POST endpoint that accepts `{ image: string (data URL), framework: "react" | "html" }`. Passes the image directly to Claude Vision API (`claude-sonnet-4-5`) as base64, strips markdown code fences from the response, and returns `{ code, framework }`.

**Components**:
- `app/components/ErrorBoundary.tsx` — Class component wrapping the entire app in `layout.tsx`
- `app/components/InstructionsModal.tsx` — Help modal shown on first visit and via Help button

**Key constraints**:
- Image validation: max 5MB, formats PNG/JPG/JPEG/WebP/GIF only
- Supported output frameworks: `react` (TypeScript component) and `html` (full page with Tailwind CDN)
- HTML framework gets a live iframe preview; React shows code only (no runtime)
- The API model is hardcoded in `route.ts` — change `claude-sonnet-4-5` there to swap models

## Tech Stack

- Next.js 16 + React 19 + TypeScript
- TailwindCSS v4
- `@anthropic-ai/sdk` for Claude Vision API
- `react-syntax-highlighter` (Prism, vscDarkPlus theme) for code display
- `lucide-react` for icons
