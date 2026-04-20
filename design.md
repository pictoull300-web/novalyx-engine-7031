# CANON MASTER SERIES — Design System

## Brand: NOVALYX RENAISSANCE
**Tagline**: Premium Music Licensing | Pachelbel's Canon Reimagined

## Color Palette
- **Royal Black**: `#07050A` (primary background)
- **Deep Black**: `#0F0D14` (card surfaces)
- **Midnight**: `#161420` (elevated surfaces)
- **Gold Liquid**: `#D4AF37` (primary accent)
- **Gold Light**: `#F5D76E` (hover states, highlights)
- **Gold Dim**: `#8B7328` (muted gold, borders)
- **Sapphire Neon**: `#1E90FF` (secondary accent, links)
- **Sapphire Dim**: `#0D4F8C` (secondary muted)
- **White Pure**: `#FAFAF9` (primary text)
- **White Muted**: `#A09B8C` (secondary text)
- **Error Red**: `#FF4444`
- **Success Green**: `#22C55E`

## Typography
- **Display/Headlines**: `Cormorant Garamond` (luxury serif, baroque feel)
- **Body/UI**: `Outfit` (clean geometric sans-serif)
- **Mono/Code**: `JetBrains Mono`
- **Hierarchy**: Display 72/56/40 → H1 36 → H2 28 → H3 22 → Body 16 → Small 14 → Tiny 12
- **Letter spacing**: Headlines -0.02em, Body 0

## Layout Principles
- Full-bleed hero sections with dramatic negative space
- Asymmetric grid compositions
- Card borders: 1px gold/10% opacity, hover → gold/30%
- No rounded corners larger than 4px (sharp, architectural)
- Section padding: 120px vertical desktop, 64px mobile

## Motion
- Page load: staggered fade-up reveals (100ms stagger)
- Gold shimmer effect on key CTAs
- Audio waveform animations (CSS-only)
- Hover: subtle scale(1.02) + gold border glow
- Transitions: 300ms cubic-bezier(0.4, 0, 0.2, 1)

## Backgrounds
- Subtle radial gradient: black center → dark purple edge
- Noise texture overlay at 3% opacity
- Gold particle/line accents on hero sections

## Components
- Buttons: Gold fill for primary, gold outline for secondary, glass for tertiary
- Cards: Dark glass (backdrop-blur + dark bg/80%)
- Audio player: Custom waveform bars, gold progress, minimal controls
- Badges: Small uppercase, gold text, dark border

## Logo Style
- NOVALYX "N" in diamond musical staff motif
- Baroque violin + holographic circuit fusion
- Colors: Royal Black, Glowing Gold, Sapphire Neon
- Use as SVG in header, simplified for favicon
