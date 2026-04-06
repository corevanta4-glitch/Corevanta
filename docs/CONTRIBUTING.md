# Contributing Guide

> **How to Contribute to Core Vanta**

Thank you for your interest in contributing to Core Vanta! This guide explains how to contribute code, documentation, and ideas.

---

## Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Workflow](#development-workflow)
4. [Coding Standards](#coding-standards)
5. [Commit Messages](#commit-messages)
6. [Pull Request Process](#pull-request-process)
7. [Testing](#testing)
8. [Documentation](#documentation)

---

## Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inspiring community for all. We pledge to:

- Be respectful and inclusive
- Welcome diverse perspectives
- Focus on constructive feedback
- Respect confidentiality
- Report concerns appropriately

### Expected Behavior

- Use welcoming and inclusive language
- Be respectful of differing opinions
- Accept constructive criticism gracefully
- Focus on what is best for the community
- Show empathy towards other community members

### Unacceptable Behavior

- Harassment or discrimination
- Offensive comments or jokes
- Trolling or personal attacks
- Publishing private information
- Other conduct that violates professional standards

---

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (or npm)
- Git
- Text editor (VS Code recommended)
- Familiarity with React and TypeScript

### Setup Development Environment

```bash
# Clone the repository
git clone https://github.com/corevanta4-glitch/Corevanta.git
cd Corevanta

# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open http://localhost:3000
```

### Useful Commands

```bash
# Development
pnpm dev              # Start dev server
pnpm build            # Build for production
pnpm preview          # Preview production build

# Code Quality
pnpm check            # TypeScript check
pnpm format           # Format code with Prettier
pnpm lint             # Check with ESLint (if configured)

# Testing
pnpm test             # Run tests (if configured)
```

---

## Development Workflow

### 1. Create a Branch

```bash
# Update main branch
git checkout main
git pull origin main

# Create feature branch
git checkout -b feature/your-feature-name

# Branch naming conventions:
# feature/add-shopping-cart
# fix/header-alignment
# docs/update-readme
# refactor/component-structure
```

### 2. Make Changes

```bash
# Edit files
# Test locally with pnpm dev
# Verify changes work correctly
```

### 3. Commit Changes

```bash
# Stage changes
git add .

# Commit with descriptive message
git commit -m "feat: add shopping cart functionality"

# See Commit Messages section for guidelines
```

### 4. Push Changes

```bash
# Push to your fork
git push origin feature/your-feature-name
```

### 5. Create Pull Request

```
1. Go to GitHub repository
2. Click "Compare & pull request"
3. Fill in PR template
4. Submit PR
5. Wait for review
```

---

## Coding Standards

### TypeScript

**Strict Mode**: All code must pass TypeScript strict mode.

```typescript
// ✅ Good: Explicit types
interface ProductProps {
  id: string;
  name: string;
  price: number;
  onSelect: (id: string) => void;
}

export function Product({ id, name, price, onSelect }: ProductProps) {
  return <div onClick={() => onSelect(id)}>{name}</div>;
}

// ❌ Bad: Implicit any
function Product(props) {
  return <div>{props.name}</div>;
}
```

### React Components

**Functional Components**: Use functional components with hooks.

```typescript
// ✅ Good: Functional component
export function Button({ label, onClick }: ButtonProps) {
  return <button onClick={onClick}>{label}</button>;
}

// ❌ Bad: Class component
class Button extends React.Component {
  render() {
    return <button onClick={this.props.onClick}>{this.props.label}</button>;
  }
}
```

**Hooks**: Use hooks for state and side effects.

```typescript
// ✅ Good: Hooks
export function Counter() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);
  
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

### Naming Conventions

```typescript
// Components: PascalCase
export function ProductCard() {}
export function HeroSection() {}

// Hooks: camelCase with 'use' prefix
export function useTheme() {}
export function useProducts() {}

// Utilities: camelCase
export function formatPrice(price: number) {}
export function calculateDiscount(original: number, discount: number) {}

// Constants: UPPER_SNAKE_CASE
const MAX_PRODUCTS_PER_PAGE = 12;
const API_TIMEOUT_MS = 5000;

// Files: kebab-case
// ProductCard.tsx
// useTheme.ts
// format-price.ts
```

### Styling

**Tailwind CSS**: Use Tailwind utilities for styling.

```tsx
// ✅ Good: Tailwind utilities
<div className="bg-white text-black p-6 rounded-lg shadow-md">
  <h2 className="text-2xl font-bold mb-4">Title</h2>
  <p className="text-gray-600">Description</p>
</div>

// ❌ Bad: Custom CSS
<div style={{ backgroundColor: 'white', padding: '24px' }}>
  <h2 style={{ fontSize: '24px', fontWeight: 'bold' }}>Title</h2>
</div>
```

**Design Tokens**: Use design tokens for consistency.

```tsx
// ✅ Good: Design tokens
<button className="bg-black text-white hover:bg-gray-900">
  Action
</button>

<div className="text-gold">Premium</div>

// ❌ Bad: Hard-coded colors
<button style={{ backgroundColor: '#000' }}>Action</button>
```

### File Organization

```
src/
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── layout/          # Layout components
│   ├── sections/        # Page sections
│   └── common/          # Shared components
├── pages/
├── hooks/
├── lib/
├── contexts/
└── types/
```

### Comments

```typescript
// ✅ Good: Clear, concise comments
// Calculate discount percentage
const discountPercent = (discount / original) * 100;

// ❌ Bad: Obvious comments
// Set x to 5
const x = 5;

// ✅ Good: JSDoc for functions
/**
 * Calculates the discounted price
 * @param original - Original price
 * @param discount - Discount amount
 * @returns Discounted price
 */
export function calculateDiscountedPrice(original: number, discount: number): number {
  return original - discount;
}
```

---

## Commit Messages

### Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Type

- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation only
- **style**: Changes that don't affect code meaning
- **refactor**: Code change that neither fixes a bug nor adds a feature
- **perf**: Code change that improves performance
- **test**: Adding or updating tests
- **chore**: Changes to build process or dependencies

### Scope

- **components**: Changes to components
- **pages**: Changes to pages
- **styles**: Changes to styling
- **docs**: Changes to documentation
- **config**: Changes to configuration

### Subject

- Use imperative mood ("add" not "added")
- Don't capitalize first letter
- No period at the end
- Limit to 50 characters

### Examples

```
feat(components): add product card component
fix(pages): correct hero section alignment
docs(readme): update installation instructions
refactor(styles): consolidate color tokens
perf(images): optimize product images
```

---

## Pull Request Process

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Related Issues
Closes #123

## Testing
- [ ] Tested on Chrome
- [ ] Tested on Firefox
- [ ] Tested on Safari
- [ ] Tested on mobile

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex logic
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Tests added/updated
- [ ] All tests passing
```

### Review Process

1. **Automated Checks**
   - TypeScript compilation
   - Linting
   - Tests (if applicable)

2. **Code Review**
   - Code quality
   - Design patterns
   - Performance
   - Accessibility
   - Security

3. **Approval**
   - At least one approval required
   - All feedback addressed
   - Ready to merge

### Merge

```bash
# Squash commits (recommended)
git merge --squash feature/your-feature

# Or merge with history
git merge feature/your-feature

# Push to main
git push origin main
```

---

## Testing

### Manual Testing Checklist

- [ ] Feature works as expected
- [ ] No console errors
- [ ] Responsive on mobile/tablet/desktop
- [ ] Keyboard navigation works
- [ ] Screen reader compatible
- [ ] Performance acceptable
- [ ] No breaking changes

### Browser Testing

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

### Performance Testing

```bash
# Build and preview
pnpm build
pnpm preview

# Run Lighthouse audit
# Target: > 90 on all metrics
```

---

## Documentation

### Code Documentation

```typescript
/**
 * ProductCard Component
 * 
 * Displays a product with image, title, price, and actions.
 * 
 * @component
 * @example
 * <ProductCard 
 *   product={product}
 *   onAddToCart={handleAdd}
 * />
 * 
 * @param {ProductCardProps} props - Component props
 * @param {Product} props.product - Product data
 * @param {Function} props.onAddToCart - Callback when add to cart clicked
 * @returns {JSX.Element} Rendered component
 */
export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  // Component implementation
}
```

### Markdown Documentation

- Use clear headings
- Include code examples
- Add table of contents
- Link to related docs
- Update when code changes

### README Updates

If your changes affect how the project works:

1. Update relevant README sections
2. Add new sections if needed
3. Update examples
4. Keep it current

---

## Questions?

- Check existing documentation
- Search GitHub issues
- Open a new issue
- Ask in discussions

---

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing to Core Vanta!**

Your efforts help make this project better for everyone. We appreciate your time and dedication.

---

**Next**: Check out the [Architecture Guide](./ARCHITECTURE.md) to understand the project structure better.
