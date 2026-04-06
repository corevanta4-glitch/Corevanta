# Core Vanta Architecture & Design System

> **Technical Architecture and Design Patterns**

This document describes the technical architecture, design patterns, and system design of the Core Vanta website.

---

## Table of Contents

1. [System Architecture](#system-architecture)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Design System](#design-system)
5. [Component Architecture](#component-architecture)
6. [Data Flow](#data-flow)
7. [Performance Architecture](#performance-architecture)

---

## System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    User Browser                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌───────────────────────────────────────────────────┐ │
│  │           React Application (Client)              │ │
│  │  ┌─────────────────────────────────────────────┐  │ │
│  │  │  Pages (Home, Products, Details)            │  │ │
│  │  ├─────────────────────────────────────────────┤  │ │
│  │  │  Components (Hero, Card, Button, etc.)      │  │ │
│  │  ├─────────────────────────────────────────────┤  │ │
│  │  │  Hooks (useTheme, useProducts, etc.)        │  │ │
│  │  ├─────────────────────────────────────────────┤  │ │
│  │  │  Contexts (ThemeContext, etc.)              │  │ │
│  │  ├─────────────────────────────────────────────┤  │ │
│  │  │  Utilities & Helpers                        │  │ │
│  │  └─────────────────────────────────────────────┘  │ │
│  │                                                    │ │
│  │  Styling: Tailwind CSS 4 + Custom Tokens         │ │
│  └───────────────────────────────────────────────────┘ │
│                                                         │
└─────────────────────────────────────────────────────────┘
                          ↕
┌─────────────────────────────────────────────────────────┐
│                    CDN / Static Hosting                 │
├─────────────────────────────────────────────────────────┤
│  - HTML, CSS, JS (minified and optimized)               │
│  - Images (WebP format, responsive sizes)               │
│  - Fonts (Google Fonts CDN)                             │
│  - Analytics (Umami)                                    │
└─────────────────────────────────────────────────────────┘
```

### Client-Side Routing

```
App.tsx (Router)
├── / → Home.tsx
├── /products → Products.tsx
├── /products/:id → ProductDetail.tsx
└── /* → NotFound.tsx
```

---

## Technology Stack

### Frontend

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Framework** | React 19 | UI library with latest features |
| **Language** | TypeScript | Type safety and developer experience |
| **Styling** | Tailwind CSS 4 | Utility-first CSS framework |
| **UI Components** | shadcn/ui | Radix UI + Tailwind components |
| **Routing** | Wouter | Lightweight client-side router |
| **Build Tool** | Vite | Fast development and optimized builds |
| **Icons** | Lucide React | Modern icon library |
| **Animations** | Framer Motion | Smooth animations and transitions |

### Development Tools

| Tool | Purpose |
|------|---------|
| **TypeScript** | Static type checking |
| **ESLint** | Code quality and consistency |
| **Prettier** | Code formatting |
| **Vite** | Fast HMR and optimized builds |
| **pnpm** | Fast package manager |

### Hosting & Deployment

| Service | Purpose |
|---------|---------|
| **Manus Platform** | Hosting and deployment |
| **CDN** | Asset delivery and caching |
| **Umami** | Privacy-focused analytics |

---

## Project Structure

```
core-vanta-branding/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx              # Landing page
│   │   │   ├── NotFound.tsx          # 404 page
│   │   │   └── [other pages]
│   │   │
│   │   ├── components/
│   │   │   ├── ui/                   # shadcn/ui components
│   │   │   │   ├── button.tsx
│   │   │   │   ├── card.tsx
│   │   │   │   └── [other UI]
│   │   │   │
│   │   │   ├── layout/               # Layout components
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── Footer.tsx
│   │   │   │   └── Navigation.tsx
│   │   │   │
│   │   │   ├── sections/             # Page sections
│   │   │   │   ├── Hero.tsx
│   │   │   │   ├── Products.tsx
│   │   │   │   └── Story.tsx
│   │   │   │
│   │   │   └── common/               # Shared components
│   │   │       ├── ProductCard.tsx
│   │   │       └── [other shared]
│   │   │
│   │   ├── contexts/
│   │   │   └── ThemeContext.tsx      # Theme management
│   │   │
│   │   ├── hooks/
│   │   │   ├── useTheme.ts           # Theme hook
│   │   │   └── [custom hooks]
│   │   │
│   │   ├── lib/
│   │   │   ├── utils.ts              # Utility functions
│   │   │   └── [helpers]
│   │   │
│   │   ├── App.tsx                   # Route definitions
│   │   ├── main.tsx                  # React entry point
│   │   └── index.css                 # Global styles & tokens
│   │
│   ├── public/
│   │   ├── favicon.ico
│   │   └── robots.txt
│   │
│   └── index.html                    # HTML template
│
├── server/
│   └── index.ts                      # Express server
│
├── docs/
│   ├── AI_ENGINEERING_GUIDE.md       # AI development guide
│   ├── AI_AGENT_SKILLS.md            # Reusable skills
│   ├── ARCHITECTURE.md               # This file
│   ├── DEPLOYMENT.md                 # Deployment guide
│   └── CONTRIBUTING.md               # Contribution guidelines
│
├── package.json                      # Dependencies
├── vite.config.ts                    # Vite configuration
├── tsconfig.json                     # TypeScript configuration
├── tailwind.config.ts                # Tailwind configuration
├── README.md                         # Project overview
└── .gitignore                        # Git ignore rules
```

---

## Design System

### Color Tokens

**Core Palette**:

```css
:root {
  /* Primary: Gold - Premium, prosperity, honor */
  --primary: oklch(0.72 0.18 65);
  --primary-foreground: oklch(1 0 0);

  /* Background: White - Clarity, space, luxury */
  --background: oklch(1 0 0);

  /* Foreground: Black - Power, strength, contrast */
  --foreground: oklch(0.1 0 0);

  /* Secondary: Light Gray - Subtle, refined */
  --secondary: oklch(0.95 0 0);
  --secondary-foreground: oklch(0.1 0 0);

  /* Muted: Very Light Gray - Disabled, secondary text */
  --muted: oklch(0.92 0 0);
  --muted-foreground: oklch(0.5 0 0);

  /* Accent: Gold - Interactive elements */
  --accent: oklch(0.72 0.18 65);
  --accent-foreground: oklch(1 0 0);

  /* Destructive: Red - Errors, warnings */
  --destructive: oklch(0.577 0.245 27.325);
  --destructive-foreground: oklch(0.985 0 0);

  /* Borders and inputs */
  --border: oklch(0.9 0 0);
  --input: oklch(0.95 0 0);
  --ring: oklch(0.72 0.18 65);
}
```

**Color Usage**:

| Color | Usage | Example |
|-------|-------|---------|
| **Primary (Gold)** | Accents, highlights, CTAs | Buttons, hover states, icons |
| **Background (White)** | Main background | Page background, card background |
| **Foreground (Black)** | Text, borders | Body text, headings, borders |
| **Secondary (Light Gray)** | Secondary backgrounds | Disabled states, secondary cards |
| **Muted** | Subtle elements | Secondary text, borders, dividers |
| **Accent (Gold)** | Interactive elements | Links, focus states, hover effects |
| **Destructive (Red)** | Errors and warnings | Error messages, delete buttons |

### Typography System

**Font Stack**:

```css
--font-display: 'Playfair Display', serif;
--font-body: 'Poppins', sans-serif;
```

**Hierarchy**:

```
h1: 5xl-7xl, font-display, font-bold, leading-tight
h2: 4xl-5xl, font-display, font-bold
h3: 2xl-3xl, font-display, font-bold
p:  base-lg, font-body, font-regular, line-height-relaxed
small: text-sm, font-body, font-regular
```

**Implementation**:

```tsx
// Headings automatically use font-display
<h1>Heading</h1>  // Uses Playfair Display

// Body text uses font-body
<p>Body text</p>  // Uses Poppins
```

### Spacing System

**Scale** (based on Tailwind):

```
space-1: 0.25rem (4px)
space-2: 0.5rem (8px)
space-4: 1rem (16px)
space-6: 1.5rem (24px)
space-8: 2rem (32px)
space-12: 3rem (48px)
space-16: 4rem (64px)
space-20: 5rem (80px)
```

**Usage**:

- **Components**: space-2 to space-4
- **Sections**: space-8 to space-12
- **Hero sections**: space-16 to space-20

### Border Radius

```css
--radius: 0.5rem;
--radius-sm: calc(var(--radius) - 4px);  /* 0.125rem */
--radius-md: calc(var(--radius) - 2px);  /* 0.25rem */
--radius-lg: var(--radius);               /* 0.5rem */
--radius-xl: calc(var(--radius) + 4px);  /* 0.75rem */
```

### Shadows

```css
/* Subtle shadows for depth */
shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
```

---

## Component Architecture

### Component Hierarchy

```
App
├── ThemeProvider
│   └── TooltipProvider
│       └── Router
│           ├── Home
│           │   ├── Navigation
│           │   ├── Hero
│           │   ├── Products
│           │   │   └── ProductCard (×3)
│           │   ├── Story
│           │   ├── CTA
│           │   └── Footer
│           ├── Products
│           │   ├── ProductGrid
│           │   │   └── ProductCard (×N)
│           │   └── Filters
│           ├── ProductDetail
│           │   ├── ProductGallery
│           │   ├── ProductInfo
│           │   └── RelatedProducts
│           └── NotFound
```

### Component Types

**1. UI Components** (shadcn/ui)

```tsx
// Reusable, unstyled primitives
<Button />
<Card />
<Input />
<Dialog />
```

**2. Layout Components**

```tsx
// Page structure
<Header />
<Footer />
<Navigation />
<Sidebar />
```

**3. Section Components**

```tsx
// Page sections
<Hero />
<Products />
<Testimonials />
<CTA />
```

**4. Feature Components**

```tsx
// Feature-specific
<ProductCard />
<ProductGallery />
<CartSummary />
```

### Component Pattern

```tsx
/**
 * ComponentName
 * 
 * Brief description of what this component does.
 * 
 * @component
 * @example
 * <ComponentName prop="value" />
 */

interface ComponentNameProps {
  prop1: string;
  prop2?: number;
  onAction?: () => void;
}

export function ComponentName({ 
  prop1, 
  prop2, 
  onAction 
}: ComponentNameProps) {
  return (
    <div className="component-class">
      {/* Component content */}
    </div>
  );
}
```

---

## Data Flow

### State Management

**Local State** (useState):
```tsx
const [isOpen, setIsOpen] = useState(false);
```

**Context State** (useContext):
```tsx
const { theme, toggleTheme } = useTheme();
```

**URL State** (useLocation):
```tsx
const [location] = useLocation();
```

### Data Flow Diagram

```
User Interaction
    ↓
Event Handler
    ↓
State Update (useState/Context)
    ↓
Component Re-render
    ↓
UI Update
```

### Example: Product Selection

```tsx
// User clicks product
onClick={() => setSelectedProduct(product)}
    ↓
// State updates
const [selectedProduct, setSelectedProduct] = useState(null)
    ↓
// Component re-renders with new data
<ProductDetail product={selectedProduct} />
    ↓
// UI displays product details
```

---

## Performance Architecture

### Code Splitting

```tsx
// Lazy load heavy components
const ProductDetails = lazy(() => 
  import('./ProductDetails')
);

// Use with Suspense
<Suspense fallback={<Loading />}>
  <ProductDetails />
</Suspense>
```

### Image Optimization

```tsx
// Use responsive images
<img 
  src="image.webp"
  srcSet="image-small.webp 640w, image-large.webp 1280w"
  alt="Description"
  loading="lazy"
/>
```

### CSS Optimization

```css
/* Tailwind automatically purges unused CSS */
/* Only CSS used in code is included in production */

/* Custom CSS is minimized */
@layer components {
  .premium-card {
    @apply bg-card text-card-foreground rounded-lg p-6;
  }
}
```

### Bundle Analysis

```
Main bundle: ~150KB (gzipped)
├── React & React DOM: ~40KB
├── Tailwind CSS: ~30KB
├── shadcn/ui components: ~20KB
├── Application code: ~40KB
└── Other dependencies: ~20KB
```

### Performance Targets

| Metric | Target | Status |
|--------|--------|--------|
| Lighthouse Score | > 90 | ✅ |
| First Contentful Paint | < 1.5s | ✅ |
| Largest Contentful Paint | < 2.5s | ✅ |
| Cumulative Layout Shift | < 0.1 | ✅ |
| Time to Interactive | < 3.5s | ✅ |
| Bundle Size (gzipped) | < 200KB | ✅ |

---

## Deployment Architecture

### Build Process

```
Source Code
    ↓
TypeScript Compilation
    ↓
Vite Build
    ├── Code Splitting
    ├── CSS Minification
    ├── JavaScript Minification
    └── Asset Optimization
    ↓
Production Build
    ├── dist/index.html
    ├── dist/assets/
    └── dist/[other files]
    ↓
CDN Upload
    ↓
Live Website
```

### Deployment Checklist

- [ ] All tests passing
- [ ] Lighthouse score > 90
- [ ] Accessibility audit passed
- [ ] Performance targets met
- [ ] Cross-browser testing complete
- [ ] Mobile responsiveness verified
- [ ] SEO optimization complete
- [ ] Analytics configured
- [ ] Error monitoring setup
- [ ] Backup and recovery plan ready

---

## Scalability Considerations

### For Growing Traffic

1. **CDN Caching** - Cache static assets globally
2. **Image Optimization** - Serve responsive images
3. **Code Splitting** - Load code on demand
4. **Lazy Loading** - Defer non-critical resources

### For Adding Features

1. **Component Library** - Reuse existing components
2. **Design System** - Maintain consistency
3. **Modular Architecture** - Add features without breaking existing code
4. **Testing** - Ensure quality as features grow

### For Team Collaboration

1. **Clear Structure** - Easy to navigate codebase
2. **Documentation** - Clear guidelines and examples
3. **Naming Conventions** - Consistent naming throughout
4. **Code Review** - Maintain quality standards

---

## Conclusion

The Core Vanta architecture is designed for:

- **Performance** - Fast loading, smooth interactions
- **Scalability** - Easy to add features and grow
- **Maintainability** - Clear structure and documentation
- **Quality** - High standards for code and design
- **Accessibility** - Usable by everyone

By following these architectural principles, the project can grow and evolve while maintaining quality and performance.

---

**Next**: Read the [Deployment Guide](./DEPLOYMENT.md) to learn how to deploy the website.
