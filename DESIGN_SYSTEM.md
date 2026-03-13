# StochLab — Design System

## Creative Vision
**"Financial Times meets Feynman Lectures"** — warm light backgrounds, serious typography, data-dense but breathable, zero decoration noise.

## Color Palette (CSS Variables)
- `--bg`: #FAFAF8 (warm paper white)
- `--bg-alt`: #F3F2EE (warm grey for cards)
- `--bg-code`: #F0EDE6 (warm sand for code blocks)
- `--fg`: #1A1A1A (near-black text)
- `--fg-muted`: #6B6B6B (secondary text)
- `--fg-dim`: #9B9B9B (tertiary text)
- `--accent-blue`: #2563EB (primary actions, links — bloomberg blue)
- `--accent-indigo`: #4F46E5 (track 1 — stochastic)
- `--accent-emerald`: #059669 (track 2 — causal ML)
- `--accent-amber`: #D97706 (warnings, important notes)
- `--border`: #E5E3DD (subtle warm borders)
- `--border-strong`: #D1CFC8 (stronger separators)

## Typography
- **Headings**: Geist Sans, weight 600-700
- **Body**: Geist Sans, weight 400, 16px/1.65 on mobile
- **Math/Code**: JetBrains Mono, weight 400
- **KaTeX**: default sizing, 0.95em inline, 1.1em display blocks
- Scale: 14/16/20/24/32/40px

## Layout Rules
- Max content width: 640px (iPhone reading width)
- Card padding: 20px mobile, 24px tablet+
- Section spacing: 32px between sections
- 8px grid system
- Sticky bottom nav: 64px height, safe-area-inset-bottom

## Component Patterns
- Cards: bg-alt background, 12px radius, 1px border, no shadow
- Buttons: 48px min height (tap target), 12px radius
- Equations: centered block with horizontal scroll wrapper
- Charts: full-width with 16px horizontal padding
- Section headers: small caps label + rule line

## Interaction
- No heavy animations — only subtle transitions (200ms ease)
- Charts: touch-friendly tooltips, pinch-to-zoom disabled
- Sliders: 48px tall thumb for iPhone
- Page transitions: simple fade (150ms)

## Content Markers
- ✓ Verified content → normal display
- ⚠ Draft content → amber left border + "À compléter" badge
- Equations → KaTeX with variable legend below
