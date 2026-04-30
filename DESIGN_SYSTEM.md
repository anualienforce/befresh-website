# 🎨 DESIGN SYSTEM GUIDE

## Overview
This Next.js project follows a comprehensive design system to ensure **consistency, professionalism, and scalability**. Every page, component, and style follows these rules.

---

## 📁 Project Structure

```
project/
├── app/
│   ├── page.tsx              ← Main homepage
│   ├── layout.tsx            ← Root layout
│   └── globals.css           ← ALL design tokens (CSS variables)
├── components/
│   └── index.tsx             ← Reusable components
├── config/
│   └── design.ts             ← Design tokens (JS reference)
├── tailwind.config.ts        ← Tailwind customization
└── public/                   ← Images, icons, etc.
```

---

## 🎯 Quick Start: Using the Design System

### 1. **Import Reusable Components**
```tsx
import { Button, Card, Heading, Text, Container, Section } from '@/components';

export default function MyPage() {
  return (
    <Section>
      <Container>
        <Heading level="h1">Hello World</Heading>
        <Text>This follows the design system</Text>
        <Button variant="primary">Click Me</Button>
      </Container>
    </Section>
  );
}
```

### 2. **Use CSS Classes**
```tsx
<div className="text-h1">This is a heading</div>
<p className="text-body">This is body text</p>
<button className="btn-primary">Primary Button</button>
```

### 3. **Use CSS Variables**
```css
.my-custom-class {
  color: var(--color-primary-blue);
  padding: var(--spacing-md);
  border-radius: var(--radius-card);
}
```

### 4. **Import Design Tokens (JS)**
```tsx
import { colors, spacing, typography } from '@/config/design';

<div style={{ color: colors.primary.blue, padding: spacing.md }}>
  Custom styled element
</div>
```

---

## 🎨 COLOR SYSTEM

### Primary Colors (Brand)
- **Blue**: `#1E4DB7` — Main brand, buttons, headings
- **Green**: `#2FA84F` — CTA, success, growth

### Secondary Colors
- **Light Blue**: `#8FB9F5` — Accents, arcs, subtle elements

### Neutral Colors
- **Background**: `#F8FAFC` — Page backgrounds
- **White**: `#FFFFFF` — Cards, containers
- **Border**: `#E2E8F0` — Dividers, borders

### Text Colors
- **Heading**: `#0F172A` — Dark, strong
- **Body**: `#475569` — Standard text
- **Light**: `#94A3B8` — Secondary, disabled

### Usage
```tsx
// Using CSS classes (auto-applied)
<h1 className="text-h1">This is automatically colored</h1>

// Using CSS variables
<div style={{ color: 'var(--color-primary-blue)' }}>Blue text</div>

// Using Tailwind
<div className="text-primary-blue">Blue text</div>
```

---

## 🔤 TYPOGRAPHY SYSTEM

### Font
**Inter** — One font throughout the entire project
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

### Font Sizes & Weights

| Usage | Size | Weight | Class | CSS Variable |
|-------|------|--------|-------|---|
| Hero Heading | 48px | Bold (700) | `.text-hero` | `var(--font-size-hero)` |
| Section Heading | 32px | SemiBold (600) | `.text-h1` | `var(--font-size-h1)` |
| Card Title | 20px | Medium (500) | `.text-h2` | `var(--font-size-h2)` |
| Body Text | 16px | Regular (400) | `.text-body` | `var(--font-size-body)` |
| Small Text | 14px | Regular (400) | `.text-small` | `var(--font-size-small)` |

### Line Height
- **Tight**: 1.4 (headings)
- **Normal**: 1.5 (small text)
- **Relaxed**: 1.6 (body text)

### Usage
```tsx
<h1 className="text-hero">Hero Heading</h1>
<h2 className="text-h1">Section Heading</h2>
<h3 className="text-h2">Card Title</h3>
<p className="text-body">Body text</p>
<p className="text-small">Small text</p>

// Or using component
<Heading level="h1">Section Heading</Heading>
```

---

## 📏 SPACING SYSTEM (8px Base Unit)

All spacing uses multiples of 8px for consistency.

| Name | Value | Usage |
|------|-------|-------|
| XS | 8px | Small gaps, tight spacing |
| SM | 16px | Medium gaps |
| MD | 24px | Standard gap, card padding |
| LG | 32px | Large gaps, section padding |
| XL | 48px | Extra large gaps |
| XXL | 64px | Maximum gaps |

### Section Spacing
- **Between sections**: 80–100px
- **Inside sections**: 40–60px padding

### Usage
```css
/* Using CSS variables */
.my-element {
  padding: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
}

/* Using Tailwind */
<div className="p-md mb-lg">Content</div>
```

---

## 🎯 BORDER RADIUS

| Element | Value | Variable |
|---------|-------|----------|
| Buttons | 10px | `--radius-button` |
| Cards | 16px | `--radius-card` |
| Inputs | 8px | `--radius-input` |

### Usage
```tsx
// Buttons automatically have 10px radius
<button className="btn-primary">Button</button>

// Cards automatically have 16px radius
<div className="card">Card content</div>

// Using CSS variable
<div style={{ borderRadius: 'var(--radius-card)' }}>Custom card</div>
```

---

## 🌙 SHADOWS

Use **subtle shadows only** for depth.

| Shadow | Value |
|--------|-------|
| Card | `0px 4px 12px rgba(0, 0, 0, 0.05)` |
| Hover | `0px 8px 16px rgba(0, 0, 0, 0.08)` |

### Usage
```css
.my-card {
  box-shadow: var(--shadow-card);
}

.my-card:hover {
  box-shadow: var(--shadow-hover);
}
```

---

## 🔘 BUTTON SYSTEM

### Primary Button (Green)
- Background: `#2FA84F`
- Text: White
- Padding: 12px 24px
- Radius: 10px
- Hover: Darker green + shadow

```tsx
<button className="btn-primary">Primary Action</button>
// Or using component
<Button variant="primary">Primary Action</Button>
```

### Secondary Button (Blue Outline)
- Border: `#1E4DB7` (2px)
- Text: `#1E4DB7`
- Background: Transparent
- Padding: 12px 24px
- Hover: Blue background + white text

```tsx
<button className="btn-secondary">Secondary Action</button>
// Or using component
<Button variant="secondary">Secondary Action</Button>
```

---

## 📐 CONTAINER & LAYOUT

### Max Width
- **Container max-width**: 1200px
- **Centered** with margin: auto
- **Padding on sides**: 32px (lg spacing)

```tsx
<div className="container">
  {/* Content is 1200px max, centered, with padding */}
</div>
```

### Grid System
- **12-column grid**
- **Gap**: 24px (md spacing)

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>
```

---

## 🧩 COMPONENT GUIDE

### Button Component
```tsx
import { Button } from '@/components';

<Button variant="primary">Click Me</Button>
<Button variant="secondary">Learn More</Button>
<Button disabled>Disabled</Button>
```

### Card Component
```tsx
import { Card } from '@/components';

<Card>
  <h3>Card Title</h3>
  <p>Card content here</p>
</Card>
```

### Heading Component
```tsx
import { Heading } from '@/components';

<Heading level="hero">Hero Title</Heading>
<Heading level="h1">Section Title</Heading>
<Heading level="h2">Card Title</Heading>
```

### Text Component
```tsx
import { Text } from '@/components';

<Text variant="body">Body text</Text>
<Text variant="small">Small text</Text>
<Text variant="light">Light text</Text>
```

### Container Component
```tsx
import { Container } from '@/components';

<Container>
  {/* Content with max-width 1200px and centered */}
</Container>
```

### Section Component
```tsx
import { Section } from '@/components';

<Section id="features">
  {/* Content with section spacing */}
</Section>
```

---

## ✅ DO'S & DON'TS

### ✅ DO
- Use predefined spacing (xs, sm, md, lg, xl, xxl)
- Use predefined colors from the system
- Use predefined font sizes and weights
- Use reusable components
- Keep borders subtle (8-10px radius)
- Use subtle shadows only
- Keep buttons consistent

### ❌ DON'T
- Randomly add new colors
- Use different padding values
- Mix fonts
- Create custom button styles
- Use heavy shadows
- Change typography sizes
- Add unstyled elements

---

## 📱 RESPONSIVE BREAKPOINTS

Using Tailwind CSS responsive prefixes:

| Breakpoint | Width | Usage |
|-----------|-------|-------|
| mobile | < 480px | `sm:` prefix |
| tablet | 768px | `md:` prefix |
| desktop | 1024px | `lg:` prefix |
| wide | 1280px | `xl:` prefix |

### Example
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {/* 1 column on mobile, 2 on tablet, 3 on desktop */}
</div>
```

---

## 🎨 CREATING NEW PAGES

### Step 1: Create the page file
```bash
# Create app/features/page.tsx
```

### Step 2: Follow the structure
```tsx
import { Section, Container, Heading, Text, Button, Card } from '@/components';

export default function FeaturesPage() {
  return (
    <div>
      <Section>
        <Container>
          <Heading level="h1">Our Features</Heading>
          <Text>Description here</Text>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
            <Card>
              <Heading level="h2">Feature 1</Heading>
              <Text variant="small">Description</Text>
            </Card>
          </div>
        </Container>
      </Section>
    </div>
  );
}
```

---

## 🚀 FILES REFERENCE

| File | Purpose |
|------|---------|
| `config/design.ts` | Design tokens (JavaScript constants) |
| `app/globals.css` | CSS variables and utility classes |
| `tailwind.config.ts` | Tailwind CSS configuration |
| `components/index.tsx` | Reusable React components |
| `app/page.tsx` | Homepage (example of design system usage) |

---

## 💡 Tips

1. **Always use components** — They enforce consistency
2. **Use CSS variables** — Easy to update globally
3. **Reference colors/spacing from config** — Single source of truth
4. **Check existing pages** — Copy the structure
5. **Update tailwind.config.ts** — If adding new design tokens
6. **Don't override styles** — Use the system instead

---

## 🤝 Questions?

- Check `config/design.ts` for all tokens
- Check `app/globals.css` for all CSS classes
- Check `components/index.tsx` for component examples
- Check `app/page.tsx` for usage examples

**Remember: Consistency = Professional Design** 🎯
