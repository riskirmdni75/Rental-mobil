# 🎨 Design System - Premium Car Rental Website

## Design Philosophy

Website ini terinspirasi dari **BMW Design Language** dengan fokus pada:
- **Minimalism** - Clean lines, generous white space
- **Premium Feel** - Luxury aesthetic dengan attention to detail
- **Performance** - Fast, smooth, responsive
- **Sophistication** - Professional dan elegant

## Color Palette

### Primary Colors
```css
Black: #000000        /* Main background */
White: #FFFFFF        /* Text and accents */
Blue Primary: #2563EB /* Brand color (blue-600) */
Blue Dark: #1E40AF    /* Hover states (blue-700) */
Blue Light: #3B82F6   /* Accents (blue-500) */
```

### Gradient Colors
```css
/* Hero gradient */
from-blue-900/20 via-black to-black

/* Card gradient */
from-gray-900/50 to-black

/* CTA gradient */
from-blue-900 to-blue-700

/* Text gradient */
from-blue-400 to-blue-600
```

### Neutral Colors
```css
Gray 900: #111827    /* Card backgrounds */
Gray 500: #6B7280    /* Secondary text */
Gray 400: #9CA3AF    /* Muted text */
White/10: rgba(255,255,255,0.1)  /* Borders */
White/5: rgba(255,255,255,0.05)  /* Subtle backgrounds */
```

## Typography

### Font Family
- **Primary**: Geist Sans (custom)
- **Fallback**: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto'
- **Monospace**: Geist Mono (untuk code)

### Font Sizes & Weights

```css
/* Hero Heading */
text-6xl md:text-8xl    /* 60px - 96px */
font-bold               /* 700 */
tracking-tight          /* Tight letter spacing */

/* Section Headings */
text-5xl md:text-6xl    /* 48px - 60px */
font-bold               /* 700 */

/* Subheadings */
text-2xl                /* 24px */
font-bold               /* 700 */

/* Body Text */
text-xl                 /* 20px */
font-light              /* 300 */

/* Small Text */
text-sm                 /* 14px */
text-xs                 /* 12px */
uppercase               /* All caps */
tracking-wide           /* Wide letter spacing */
tracking-[0.3em]        /* Extra wide (0.3em) */
```

### Typography Scale
- **Display**: 96px / 80px / 60px (Hero, main headings)
- **Heading**: 48px / 36px / 24px (Section titles)
- **Body**: 20px / 16px / 14px (Paragraph text)
- **Small**: 12px (Labels, captions)

## Layout & Spacing

### Container
```css
max-w-7xl              /* 1280px max width */
mx-auto                /* Center aligned */
px-6 lg:px-8          /* Horizontal padding */
```

### Section Spacing
```css
py-24                  /* 96px vertical padding */
py-32                  /* 128px for hero/CTA */
```

### Element Spacing
- **Gaps**: 2, 3, 4, 6, 8, 12 (8px - 48px)
- **Padding**: 4, 6, 8, 10, 12 (16px - 48px)
- **Margins**: 4, 6, 8, 12, 16, 24 (16px - 96px)

## Components

### Buttons

#### Primary Button
```css
bg-white text-black
px-10 py-4
rounded-sm
text-sm font-semibold
hover:bg-gray-200
tracking-wide uppercase
transition
```

#### Secondary Button
```css
border border-white/30
text-white
px-10 py-4
rounded-sm
text-sm font-semibold
hover:bg-white/10
tracking-wide uppercase
transition
```

#### CTA Button
```css
bg-blue-600 text-white
px-6 py-3
rounded-sm
hover:bg-blue-700
text-sm font-semibold
uppercase tracking-wide
transition
```

### Cards

#### Vehicle Card
```css
/* Container */
bg-gradient-to-b from-gray-900 to-black
border border-white/10
rounded-sm
hover:border-blue-500/50
hover:scale-[1.02]
transition-all duration-500

/* Image Container */
h-64
bg-gradient-to-br from-gray-800 to-gray-900

/* Content */
p-6
```

#### Feature Card
```css
bg-gradient-to-b from-gray-900/50 to-black
border border-white/10
p-8
rounded-sm
hover:border-blue-500/50
hover:scale-105
transition-all duration-500
```

### Navigation

#### Navbar
```css
/* Container */
fixed w-full
bg-black/90 backdrop-blur-md
z-50
border-b border-white/10

/* Height */
h-20

/* Links */
text-gray-300
hover:text-white
text-sm font-medium
tracking-wide
uppercase
```

### Effects & Animations

#### Hover Effects
```css
/* Scale up */
hover:scale-105
hover:scale-[1.02]

/* Border glow */
hover:border-blue-500/50

/* Background change */
hover:bg-white/10
hover:bg-blue-700

/* Transform */
transition-all duration-500
```

#### Background Patterns
```css
/* Grid pattern */
background-image: 
  linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px),
  linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px);
background-size: 50px 50px;
```

#### Gradients
```css
/* Text gradient */
text-transparent bg-clip-text
bg-gradient-to-r from-blue-400 to-blue-600

/* Background gradient */
bg-gradient-to-br from-blue-900/20 via-black to-black
bg-gradient-to-b from-black to-gray-900
```

## Icons & Graphics

### Icon Style
- **Library**: Heroicons (outline style)
- **Size**: w-4 h-4 (16px), w-6 h-6 (24px), w-12 h-12 (48px)
- **Stroke Width**: 1.5 - 2
- **Color**: currentColor (inherits from parent)

### Logo
- **Shape**: Circle gradient (blue-500 to blue-700)
- **Size**: 40px (w-10 h-10)
- **Text**: RENTALMOBIL (split with color accent)

## Responsive Breakpoints

```css
/* Mobile First Approach */
default:        < 640px   (mobile)
sm:            640px      (small tablet)
md:            768px      (tablet)
lg:            1024px     (desktop)
xl:            1280px     (large desktop)
2xl:           1536px     (extra large)
```

### Responsive Grid
```css
/* Mobile: 1 column */
grid-cols-1

/* Tablet: 2 columns */
md:grid-cols-2

/* Desktop: 3 columns */
lg:grid-cols-3

/* Large Desktop: 4 columns */
xl:grid-cols-4
```

## Accessibility

### Focus States
```css
focus:outline-none
focus:ring-2
focus:ring-blue-500
focus:ring-offset-2
focus:ring-offset-black
```

### Color Contrast
- Text on black background: White (#FFFFFF) - AAA
- Primary blue on black: #2563EB - AA
- Gray text on black: #9CA3AF - AA

### Keyboard Navigation
- All interactive elements tabbable
- Visible focus indicators
- Logical tab order

## Motion & Animation

### Timing Functions
```css
/* Default */
transition

/* Custom duration */
transition-all duration-500
transition-opacity duration-300

/* Ease functions */
ease-in-out (default)
ease-out (for entrances)
ease-in (for exits)
```

### Scroll Behavior
```css
html {
  scroll-behavior: smooth;
}
```

### Hover Transitions
- **Fast**: 150ms (buttons, links)
- **Medium**: 300ms (cards, images)
- **Slow**: 500ms (complex transforms)

## Special Effects

### Backdrop Blur
```css
backdrop-blur-md      /* Navbar */
backdrop-blur-lg      /* Modals */
```

### Box Shadows
```css
/* Subtle */
shadow-lg

/* Strong */
shadow-2xl

/* Glow effect (hover) */
shadow-blue-500/50
```

### Border Styles
```css
/* Default */
border border-white/10

/* Hover */
hover:border-blue-500/50

/* Top border only */
border-t border-white/10
```

## Content Guidelines

### Headings
- Use ALL CAPS for impact
- Split phrases across lines for drama
- Use gradient text for emphasis

### Copy Tone
- **Concise**: Short, impactful sentences
- **Premium**: Sophisticated vocabulary
- **Active**: Action-oriented language
- **Confident**: No apologetic tone

### Call-to-Actions
- Use imperative verbs (Book, Explore, Discover)
- Keep it short (1-3 words)
- ALL CAPS with letter spacing

## Images

### Image Treatment
- **Overlay**: Dark gradient overlay for text readability
- **Aspect Ratio**: 16:9 for car images
- **Quality**: High resolution, compressed
- **Lazy Loading**: Below the fold

### Placeholder
- Gradient background
- Centered icon/emoji
- Smooth transition on load

## Performance

### Optimization
- Next.js Image component
- Lazy load below fold
- Code splitting
- CSS purging (Tailwind)
- Font optimization

### Target Metrics
- **LCP**: < 2.5s
- **FID**: < 100ms
- **CLS**: < 0.1
- **Lighthouse**: > 90

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Progressive Enhancement
- Core functionality works without JS
- Enhanced with animations and interactions
- Graceful degradation for older browsers

## Design Tokens

```json
{
  "colors": {
    "primary": "#2563EB",
    "black": "#000000",
    "white": "#FFFFFF",
    "gray-900": "#111827"
  },
  "spacing": {
    "xs": "0.5rem",
    "sm": "1rem",
    "md": "1.5rem",
    "lg": "2rem",
    "xl": "3rem"
  },
  "borderRadius": {
    "none": "0",
    "sm": "0.125rem",
    "md": "0.375rem",
    "lg": "0.5rem",
    "full": "9999px"
  },
  "transitions": {
    "fast": "150ms",
    "base": "300ms",
    "slow": "500ms"
  }
}
```

## Implementation Checklist

Design Implementation:
- [x] Color palette applied
- [x] Typography system implemented
- [x] Component library created
- [x] Responsive breakpoints configured
- [x] Hover effects added
- [x] Animations implemented
- [x] Icons integrated
- [x] Accessibility features
- [x] Performance optimizations

## Resources

- **Figma**: [Design file link]
- **Style Guide**: This document
- **Component Library**: Storybook (future)
- **Icons**: Heroicons
- **Fonts**: Geist Sans & Geist Mono

---

Design crafted with precision. Inspired by automotive excellence.
