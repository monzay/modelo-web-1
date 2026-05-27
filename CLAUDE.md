# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev        # Start development server
pnpm build      # Production build (TypeScript errors are suppressed — see next.config.mjs)
pnpm lint       # Run ESLint
pnpm start      # Start production server
```

## Architecture

Single-page Next.js 16 App Router marketing site for **GiGi Energy Drink**, targeting a Gen Z audience.

**Page structure** (`app/page.tsx`): all sections are composed in order — `Navigation → HeroSection → FlavorCarousel → BentoGrid → ActivationsSection → SocialSection → Footer`. Each section is a named export in its own file under `components/`.

**Root wrappers** (`app/layout.tsx`):
- `ClickSpark` — canvas-based spark burst on every click (configured lime `#AFFF00` sparks)
- `LenisProvider` — wraps `ReactLenis` for buttery smooth scroll (`lerp: 0.1`, `duration: 1.2`)
- Navigation uses `useLenis()` to programmatically scroll to section anchors

**Animation patterns**: Framer Motion is used throughout with consistent conventions:
- `useScroll` + `useTransform` + `useSpring` for parallax (spring config: `stiffness: 100, damping: 30`)
- `whileInView` with `viewport={{ once: true }}` for scroll-triggered reveals
- `AnimatePresence` for mount/unmount transitions (mobile menu, carousel slides)
- 3D tilt cards use `useMotionValue` + `useSpring` on mouse position, with `style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}`

**Brand design tokens** (defined in `app/globals.css` and exposed as Tailwind utilities):
- Primary lime: `#AFFF00` / CSS var `--lime` / Tailwind `bg-lime`
- Dark charcoal: `#121212` / CSS var `--charcoal` / Tailwind `bg-charcoal`
- Fonts: Inter (`--font-sans`) + JetBrains Mono (`--font-mono`)

**Custom CSS classes** in `globals.css`: `.animate-float`, `.animate-pulse-glow`, `.animate-marquee`, `.noise-overlay` (SVG grain texture via `::before` pseudo-element).

**`components/ui/`**: Full shadcn/ui component library. Most components are not used by the current landing page but are available for future sections.

**Product images** live in `public/images/` (`drink1.png`, `drink2.png`). The flavor carousel references these directly; adding a new flavor requires adding an entry to the `flavors` array in `components/flavor-carousel.tsx` and placing its image in `public/images/`.

**`next.config.mjs`** sets `typescript.ignoreBuildErrors: true` and `images.unoptimized: true` — intentional for this template origin; TypeScript errors won't block builds.
