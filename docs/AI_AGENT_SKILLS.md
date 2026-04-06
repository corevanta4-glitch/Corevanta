# AI Agent Skills for Web Development

> **Reusable Skill Definitions for Autonomous Web Development**

This document defines reusable skills that AI agents can use to autonomously design, build, and optimize professional websites.

---

## Table of Contents

1. [Skill Framework](#skill-framework)
2. [Core Skills](#core-skills)
3. [Specialized Skills](#specialized-skills)
4. [Skill Composition](#skill-composition)
5. [Skill Templates](#skill-templates)

---

## Skill Framework

### What is a Skill?

A skill is a **well-defined, reusable procedure** that an AI agent can execute to accomplish a specific task. Skills combine:

- **Knowledge** - Information and best practices
- **Process** - Step-by-step procedure
- **Validation** - Quality checks and success criteria
- **Output** - Deliverable and format

### Skill Anatomy

```yaml
Skill: Design Professional Landing Page
Version: 1.0
Category: Design
Complexity: Advanced

Prerequisites:
  - Brand guidelines defined
  - Target audience identified
  - Key messaging established

Process:
  1. Analyze brand and audience
  2. Research competitor designs
  3. Define layout and structure
  4. Create wireframes
  5. Design visual mockups
  6. Generate design assets
  7. Create component specifications

Validation:
  - Design aligns with brand
  - Layout is responsive
  - Accessibility standards met
  - Performance targets met

Output:
  - Design mockups (Figma/images)
  - Component specifications
  - Asset library
  - Design system documentation
```

---

## Core Skills

### Skill 1: Brand Identity Definition

**Purpose**: Establish visual and verbal brand identity

**When to Use**: At project start, before any design or development

**Process**:

1. **Gather Information**
   - Brand name and mission
   - Target audience and values
   - Competitive landscape
   - Unique value proposition

2. **Define Visual Identity**
   - Color palette (primary, secondary, accents)
   - Typography (display and body fonts)
   - Logo and mark design
   - Imagery style (photography, illustration, abstract)

3. **Define Verbal Identity**
   - Brand voice and tone
   - Key messaging
   - Taglines and mottos
   - Communication guidelines

4. **Create Brand Guidelines**
   - Logo usage rules
   - Color specifications (RGB, HEX, OKLCH)
   - Typography hierarchy
   - Spacing and sizing rules
   - Imagery guidelines
   - Do's and don'ts

**Validation**:
- [ ] Brand guidelines are comprehensive
- [ ] Visual identity is distinctive
- [ ] Messaging is clear and compelling
- [ ] Guidelines are actionable

**Output**:
```
brand-guidelines/
├── overview.md
├── visual-identity.md
├── color-palette.md
├── typography.md
├── imagery-style.md
└── dos-and-donts.md
```

---

### Skill 2: Design System Creation

**Purpose**: Build reusable design components and tokens

**When to Use**: After brand identity is defined, before component development

**Process**:

1. **Define Design Tokens**
   - Colors (primary, secondary, accents, neutrals)
   - Typography (font families, sizes, weights)
   - Spacing (scale, margins, padding)
   - Shadows and depth
   - Border radius and curves
   - Animations and transitions

2. **Create Base Components**
   - Button (primary, secondary, tertiary)
   - Input fields (text, email, password)
   - Card (default, elevated, outlined)
   - Badge and tag
   - Alert and notification
   - Modal and dialog

3. **Create Layout Components**
   - Hero section
   - Grid and flex layouts
   - Navigation bar
   - Footer
   - Sidebar
   - Breadcrumb

4. **Document Component Library**
   - Component specifications
   - Usage guidelines
   - Code examples
   - Accessibility notes
   - Performance considerations

**Validation**:
- [ ] All tokens are defined
- [ ] Components are reusable
- [ ] Accessibility standards met
- [ ] Documentation is complete
- [ ] Components work across browsers

**Output**:
```
design-system/
├── tokens.css
├── components/
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Input.tsx
│   └── ...
├── layouts/
│   ├── Hero.tsx
│   ├── Grid.tsx
│   └── ...
└── documentation/
    ├── component-specs.md
    ├── usage-guide.md
    └── accessibility.md
```

---

### Skill 3: Professional Landing Page Design

**Purpose**: Design and build high-converting landing page

**When to Use**: For new product or service launch

**Process**:

1. **Analyze Requirements**
   - Primary goal (sign up, purchase, learn)
   - Target audience
   - Key benefits
   - Call-to-action
   - Success metrics

2. **Research & Inspiration**
   - Study competitor landing pages
   - Analyze high-converting pages
   - Identify design patterns
   - Note best practices

3. **Create Wireframe**
   - Hero section
   - Value proposition
   - Features/benefits
   - Social proof
   - Call-to-action
   - Footer

4. **Design Visual Mockup**
   - Apply brand colors and typography
   - Create premium aesthetic
   - Design interactive elements
   - Plan animations and transitions

5. **Generate Assets**
   - Hero background image
   - Product/feature images
   - Icons and illustrations
   - Social proof graphics

6. **Build Components**
   - Hero section component
   - Feature card component
   - Testimonial component
   - CTA button component

7. **Implement Page**
   - Compose page from components
   - Add animations
   - Optimize performance
   - Test responsiveness

**Validation**:
- [ ] Design aligns with brand
- [ ] Page is responsive
- [ ] Performance > 90 Lighthouse score
- [ ] Accessibility WCAG AA compliant
- [ ] CTA is prominent and clear
- [ ] Mobile UX is optimized

**Output**:
```
landing-page/
├── LandingPage.tsx
├── components/
│   ├── Hero.tsx
│   ├── Features.tsx
│   ├── Testimonials.tsx
│   └── CTA.tsx
├── assets/
│   ├── hero-bg.webp
│   ├── product.webp
│   └── ...
└── styles/
    └── landing-page.css
```

---

### Skill 4: E-Commerce Product Showcase

**Purpose**: Build product display and shopping experience

**When to Use**: For apparel, merchandise, or product sales

**Process**:

1. **Define Product Structure**
   - Product categories
   - Product attributes (size, color, price)
   - Inventory management
   - Pricing strategy

2. **Design Product Card**
   - Product image
   - Product name and price
   - Rating and reviews
   - Quick actions (add to cart, wishlist)
   - Hover effects

3. **Create Product Grid**
   - Responsive layout (1-4 columns)
   - Filtering options
   - Sorting options
   - Pagination or infinite scroll

4. **Design Product Detail Page**
   - Large product image gallery
   - Product description
   - Size/color selector
   - Quantity selector
   - Add to cart button
   - Related products
   - Reviews and ratings

5. **Implement Shopping Cart**
   - Cart display
   - Item management (add, remove, update)
   - Cart summary
   - Checkout process
   - Order confirmation

**Validation**:
- [ ] Product information is clear
- [ ] Images are high quality
- [ ] Cart functionality works
- [ ] Checkout is smooth
- [ ] Mobile shopping experience is optimized

**Output**:
```
e-commerce/
├── pages/
│   ├── Products.tsx
│   ├── ProductDetail.tsx
│   └── Cart.tsx
├── components/
│   ├── ProductCard.tsx
│   ├── ProductGallery.tsx
│   ├── SizeSelector.tsx
│   └── CartSummary.tsx
└── hooks/
    ├── useCart.ts
    └── useProducts.ts
```

---

### Skill 5: Performance Optimization

**Purpose**: Ensure website loads fast and performs well

**When to Use**: After initial build, before launch

**Process**:

1. **Audit Current Performance**
   - Run Lighthouse
   - Measure Core Web Vitals
   - Analyze bundle size
   - Check image sizes

2. **Optimize Images**
   - Convert to WebP format
   - Create responsive images
   - Implement lazy loading
   - Compress without quality loss

3. **Optimize Code**
   - Remove unused CSS
   - Code splitting
   - Minify JavaScript
   - Tree shaking

4. **Optimize Delivery**
   - Enable gzip compression
   - Use CDN for assets
   - Implement caching headers
   - Optimize fonts loading

5. **Monitor & Maintain**
   - Set up performance monitoring
   - Create performance budget
   - Regular audits
   - Continuous optimization

**Validation**:
- [ ] Lighthouse score > 90
- [ ] First Contentful Paint < 1.5s
- [ ] Cumulative Layout Shift < 0.1
- [ ] Time to Interactive < 3.5s
- [ ] Bundle size < 200KB (gzipped)

**Output**:
```
performance-report/
├── lighthouse-report.html
├── bundle-analysis.md
├── optimization-checklist.md
└── monitoring-setup.md
```

---

### Skill 6: Accessibility Compliance

**Purpose**: Ensure website is usable by everyone

**When to Use**: Throughout development, before launch

**Process**:

1. **Semantic HTML**
   - Use proper heading hierarchy
   - Use semantic elements (nav, main, article)
   - Use form labels and fieldsets
   - Use alt text for images

2. **Color & Contrast**
   - Check color contrast (WCAG AA minimum)
   - Don't rely on color alone
   - Test with color blindness simulator
   - Ensure text is readable

3. **Keyboard Navigation**
   - All interactive elements are keyboard accessible
   - Tab order is logical
   - Focus indicators are visible
   - Shortcuts are documented

4. **Screen Reader Support**
   - Use ARIA attributes appropriately
   - Test with screen readers
   - Ensure announcements are clear
   - Provide text alternatives

5. **Motion & Animation**
   - Respect prefers-reduced-motion
   - Animations are not distracting
   - No auto-playing videos
   - Flashing content avoided

**Validation**:
- [ ] WCAG AA compliance verified
- [ ] Axe accessibility audit passed
- [ ] Keyboard navigation works
- [ ] Screen reader tested
- [ ] Color contrast verified

**Output**:
```
accessibility-report/
├── wcag-checklist.md
├── audit-results.md
├── remediation-guide.md
└── testing-notes.md
```

---

## Specialized Skills

### Skill 7: AI Image Generation for Branding

**Purpose**: Generate custom visual assets for brand

**When to Use**: For hero images, backgrounds, product showcases

**Process**:

1. **Define Image Requirements**
   - Purpose (hero, background, product)
   - Dimensions and aspect ratio
   - Style and aesthetic
   - Color palette
   - Key elements to include

2. **Craft Detailed Prompt**
   - Describe composition
   - Specify colors and lighting
   - Reference style/mood
   - Include constraints
   - Mention quality standards

3. **Generate Images**
   - Create multiple variations
   - Evaluate quality
   - Select best options
   - Request refinements if needed

4. **Optimize for Web**
   - Convert to WebP
   - Create responsive sizes
   - Compress without quality loss
   - Upload to CDN

5. **Implement in Design**
   - Use in appropriate sections
   - Ensure text contrast
   - Add fallback colors
   - Test across devices

**Example Prompt**:
```
Generate a luxury minimalist abstract background for premium apparel branding.
- Clean white base with subtle geometric patterns in black and gold
- Elegant diagonal lines and minimal shapes
- Sophisticated lighting and texture
- Modern, high-end aesthetic
- 4K quality, 16:9 aspect ratio
- Include subtle gold accents (#D4AF37) suggesting prosperity
```

**Output**:
```
assets/
├── hero-background.webp
├── hero-background-small.webp
├── product-showcase.webp
└── pattern-texture.webp
```

---

### Skill 8: Content Strategy & SEO

**Purpose**: Create compelling content optimized for search

**When to Use**: For all pages, especially landing pages

**Process**:

1. **Keyword Research**
   - Identify target keywords
   - Analyze search volume
   - Assess competition
   - Find long-tail opportunities

2. **Content Planning**
   - Define content pillars
   - Create content calendar
   - Plan page structure
   - Outline key messages

3. **Write Compelling Copy**
   - Clear value proposition
   - Benefit-focused messaging
   - Strong calls-to-action
   - Social proof and credibility

4. **Optimize for SEO**
   - Use keywords naturally
   - Optimize title and meta description
   - Create descriptive headings
   - Use internal linking
   - Optimize images (alt text, file names)

5. **Implement Technical SEO**
   - XML sitemap
   - Robots.txt
   - Structured data (Schema.org)
   - Open Graph tags
   - Mobile optimization

**Validation**:
- [ ] Keywords are integrated naturally
- [ ] Meta descriptions are compelling
- [ ] Headings are descriptive
- [ ] Images have alt text
- [ ] Links are relevant
- [ ] Mobile version is optimized

**Output**:
```
seo-optimization/
├── keyword-research.md
├── content-strategy.md
├── seo-checklist.md
└── implementation-guide.md
```

---

## Skill Composition

### Combining Skills for Complex Projects

**Example: Complete E-Commerce Website**

```
1. Brand Identity Definition
   ↓
2. Design System Creation
   ↓
3. Professional Landing Page Design
   ↓
4. E-Commerce Product Showcase
   ↓
5. AI Image Generation for Branding
   ↓
6. Content Strategy & SEO
   ↓
7. Performance Optimization
   ↓
8. Accessibility Compliance
   ↓
9. Launch & Monitoring
```

### Workflow for Core Vanta Project

```
Phase 1: Foundation
├── Brand Identity Definition
└── Design System Creation

Phase 2: Design & Assets
├── Professional Landing Page Design
├── AI Image Generation for Branding
└── E-Commerce Product Showcase

Phase 3: Optimization
├── Performance Optimization
├── Accessibility Compliance
└── Content Strategy & SEO

Phase 4: Launch
├── Testing & QA
├── Deployment
└── Monitoring & Maintenance
```

---

## Skill Templates

### Template 1: Design Skill

```yaml
Skill: [Skill Name]
Version: 1.0
Category: Design
Complexity: [Basic/Intermediate/Advanced]

Purpose: [What this skill accomplishes]

Prerequisites:
  - [Requirement 1]
  - [Requirement 2]

Process:
  1. [Step 1]
  2. [Step 2]
  3. [Step 3]

Validation:
  - [ ] [Check 1]
  - [ ] [Check 2]

Output:
  - [Deliverable 1]
  - [Deliverable 2]

Examples:
  - [Example 1]
  - [Example 2]
```

### Template 2: Development Skill

```yaml
Skill: [Skill Name]
Version: 1.0
Category: Development
Complexity: [Basic/Intermediate/Advanced]

Purpose: [What this skill accomplishes]

Prerequisites:
  - [Requirement 1]
  - [Requirement 2]

Process:
  1. [Step 1]
  2. [Step 2]
  3. [Step 3]

Code Examples:
  - [Example 1]
  - [Example 2]

Testing:
  - [ ] [Test 1]
  - [ ] [Test 2]

Performance Targets:
  - [Metric 1]: [Target]
  - [Metric 2]: [Target]

Output:
  - [Deliverable 1]
  - [Deliverable 2]
```

### Template 3: Optimization Skill

```yaml
Skill: [Skill Name]
Version: 1.0
Category: Optimization
Complexity: [Basic/Intermediate/Advanced]

Purpose: [What this skill accomplishes]

Current State Assessment:
  - [Metric 1]: [Current value]
  - [Metric 2]: [Current value]

Target State:
  - [Metric 1]: [Target value]
  - [Metric 2]: [Target value]

Optimization Steps:
  1. [Step 1]
  2. [Step 2]
  3. [Step 3]

Validation:
  - [ ] [Check 1]
  - [ ] [Check 2]

Output:
  - [Deliverable 1]
  - [Deliverable 2]
```

---

## Skill Best Practices

### 1. Keep Skills Focused

Each skill should accomplish one primary goal. If a skill is too broad, break it into multiple skills.

### 2. Make Skills Reusable

Skills should be applicable to different projects. Generic enough for reuse, specific enough to be actionable.

### 3. Document Thoroughly

Clear documentation enables AI agents and humans to execute skills consistently.

### 4. Include Validation

Always define success criteria and validation steps.

### 5. Provide Examples

Real examples help clarify expectations and improve execution.

### 6. Update Regularly

As best practices evolve, update skills to reflect current standards.

---

## Conclusion

These skills form a comprehensive toolkit for AI-assisted web development. By combining and sequencing skills appropriately, you can build professional, high-quality websites efficiently.

The key to effective skill use is:
- **Clear definition** - Know exactly what the skill accomplishes
- **Proper sequencing** - Execute skills in the right order
- **Rigorous validation** - Ensure quality at each step
- **Continuous improvement** - Refine skills based on results

---

**Next**: Read the [Architecture Guide](./ARCHITECTURE.md) to understand the technical structure of the Core Vanta project.
