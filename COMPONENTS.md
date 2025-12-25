# Component Documentation

## Overview

This document provides detailed information about each component in the Sammaut landing page project.

---

## 🧩 Reusable Components (Primitives.tsx)

### Container
**Purpose**: Responsive container wrapper with max-width constraints

**Props**:
- `size`: "sm" | "md" | "lg" | "xl" (default: "lg")
- `className`: Additional CSS classes
- `children`: React components

**Max Widths**:
- sm: 2xl (28rem)
- md: 4xl (42rem)
- lg: 6xl (64rem)
- xl: 7xl (80rem)

**Usage**:
```tsx
<Container size="lg">
  Your content here
</Container>
```

---

### Section
**Purpose**: Full-width semantic section with optional background variants

**Props**:
- `variant`: "default" | "dark" | "gradient" (default: "default")
- `className`: Additional CSS classes
- `children`: React components

**Variants**:
- default: bg-slate-950
- dark: bg-slate-900
- gradient: bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950

**Usage**:
```tsx
<Section variant="default">
  <Container>Your content</Container>
</Section>
```

---

### Heading
**Purpose**: Semantic heading component with typography hierarchy

**Props**:
- `level`: 1 | 2 | 3 | 4 | 5 | 6 (default: 1)
- `gradient`: boolean (default: false) - Applies gradient-text class
- `align`: "left" | "center" | "right" (default: "center")
- `className`: Additional CSS classes
- `children`: Text content

**Font Sizes**:
- Level 1: text-4xl sm:text-5xl lg:text-6xl
- Level 2: text-3xl sm:text-4xl lg:text-5xl
- Level 3: text-2xl sm:text-3xl lg:text-4xl
- Level 4: text-xl sm:text-2xl lg:text-3xl
- Level 5: text-lg sm:text-xl lg:text-2xl
- Level 6: text-base sm:text-lg lg:text-xl

**Usage**:
```tsx
<Heading level={1} gradient align="center">
  Build Tomorrow, Today
</Heading>
```

---

### Text
**Purpose**: Semantic paragraph with variants and muted option

**Props**:
- `variant`: "body" | "small" | "xs" (default: "body")
- `muted`: boolean (default: false) - Uses slate-400 color
- `className`: Additional CSS classes
- `children`: Text content

**Sizes**:
- body: text-lg (default)
- small: text-sm
- xs: text-xs

**Colors**:
- normal: text-slate-100
- muted: text-slate-400

**Usage**:
```tsx
<Text variant="body" muted>
  This is muted body text
</Text>
```

---

## 🔘 Button Component

### Button
**Purpose**: Versatile button with multiple variants and sizes

**Props**:
- `variant`: "primary" | "secondary" | "ghost" | "outline" (default: "primary")
- `size`: "sm" | "md" | "lg" | "xl" (default: "md")
- `isLoading`: boolean - Shows loading spinner
- `disabled`: boolean
- `className`: Additional CSS classes
- Standard button HTML attributes

**Variants**:
- **primary**: Sky gradient background with shadow effect
- **secondary**: White/10 background with border
- **ghost**: Transparent, hover background
- **outline**: Bordered style

**Sizes**:
- sm: px-3 py-1.5 text-sm
- md: px-5 py-2.5 text-base
- lg: px-8 py-3.5 text-lg
- xl: px-10 py-4 text-xl

**Usage**:
```tsx
<Button variant="primary" size="lg">
  Get Started
  <ArrowRight className="ml-2 h-5 w-5" />
</Button>
```

---

## 📄 Page Sections

### HeroSection
**Location**: `components/HeroSection.tsx`

**Features**:
- Animated gradient background with two motion elements
- 4-line headline with gradient text
- Descriptive subheading
- Dual CTA buttons (primary + secondary)
- Testimonial snippet with 5-star rating
- Badge with emoji and offer text

**Animations**:
- Container fade-in with staggered children
- Item fade-in + slide up
- Gradient circles with Y/X movement (8s & 10s loops)

**Props**: None - Standalone component

**Key Elements**:
- `containerVariants`: Controls stagger timing
- `itemVariants`: Controls individual item animation
- Motion background divs with different timings
- Glass-effect testimonial card

---

### SocialProofSection
**Location**: `components/SocialProofSection.tsx`

**Features**:
- 6 company logo placeholders (gradient circles with initials)
- Trust statement with user count
- Scroll-triggered animations
- Responsive grid layout

**Animations**:
- Items scale-in on scroll
- Hover scale effect on logo cards

**Props**: None - Standalone component

**Key Elements**:
- Company array with name and initials
- Grid: 2 cols mobile → 3 cols tablet → 6 cols desktop
- WhileInView for scroll triggers

---

### FeaturesSection
**Location**: `components/FeaturesSection.tsx`

**Features**:
- 6 feature cards with icons
- Icon backgrounds with gradient overlays
- Hover animations (lift + color change)
- Accent line animation on hover
- Scroll-triggered staggered animations

**Animations**:
- Cards lift up on hover (y: -8)
- Icon background becomes more opaque
- Accent line grows on hover (w-0 → w-12)

**Props**: None - Standalone component

**Icons Used**:
- Zap (Lightning Fast)
- Shield (Enterprise Security)
- Rocket (Scale Effortlessly)
- BarChart3 (Advanced Analytics)
- Lock (Privacy First)
- Users (Team Collaboration)

---

### HowItWorksSection
**Location**: `components/HowItWorksSection.tsx`

**Features**:
- 3-step process with circular badges
- Animated connecting lines between steps
- Desktop layout with horizontal lines
- Mobile layout with vertical arrows
- Checklist items with checkmark icons
- Hover effects on step cards

**Animations**:
- Cards lift on hover
- Connecting lines scale-in from left
- Scroll-triggered staggered animations

**Props**: None - Standalone component

**Key Elements**:
- Step array with number, title, description, details
- ScaleX animation on connecting lines
- CheckCircle2 icons for features
- Responsive grid with mobile arrow indicators

---

### TestimonialsSection
**Location**: `components/TestimonialsSection.tsx`

**Features**:
- 4 customer testimonials with avatar circles
- 5-star ratings with individual star animations
- Author information (name, role, company)
- Hover lift effect
- 2-column responsive grid

**Animations**:
- Cards lift on hover
- Stars scale-in individually with stagger
- Scroll-triggered card animations

**Props**: None - Standalone component

**Testimonial Data**:
Each testimonial includes:
- 5-star rating
- Quote text
- Author name
- Role
- Company
- Avatar initials

---

### CTASection
**Location**: `components/CTASection.tsx`

**Features**:
- Bold gradient headline
- Compelling copy
- Dual CTA buttons
- "Limited time offer" badge
- Trust indicators
- Animated background gradient

**Animations**:
- Fade-in + slide-up on scroll
- Gradient circles move with different timings
- Staggered element animations

**Props**: None - Standalone component

**Key Elements**:
- Badge with Zap icon
- Three trust points at bottom
- Green dots as indicators
- WhileInView triggers

---

### Footer
**Location**: `components/Footer.tsx`

**Features**:
- Brand logo and description
- 4 footer link categories
- Social media icons (4 total)
- Copyright notice with dynamic year
- Hover animations
- Responsive layout

**Animations**:
- Links fade-in with stagger on scroll
- Social icons scale and lift on hover
- Icons have tap animation (scale down)

**Props**: None - Standalone component

**Social Links**:
- Twitter
- GitHub
- LinkedIn
- Instagram

**Footer Categories**:
- Product (Features, Pricing, Security, Status)
- Company (About, Blog, Careers, Contact)
- Resources (Documentation, API Docs, Support, Community)
- Legal (Privacy, Terms, Cookies, GDPR)

---

## 🎨 CSS Classes & Utilities

### Glass Effect
```css
.glass-effect {
  @apply backdrop-blur-md bg-white/5 border border-white/10 rounded-lg;
}
```

### Gradient Text
```css
.gradient-text {
  @apply bg-gradient-to-r from-sky-400 via-blue-400 to-sky-600 bg-clip-text text-transparent;
}
```

### Button Styles
- `.btn-primary`: Primary button style
- `.btn-secondary`: Secondary button style
- `.btn-ghost`: Ghost button style

### Animations
- `.fade-in`: Fade in + slide up animation

---

## 🔄 Animation Patterns

### Scroll-Triggered Animations
Used in: Features, How It Works, Testimonials, Footer, Social Proof

```tsx
initial="hidden"
whileInView="visible"
viewport={{ once: true, margin: '-100px' }}
```

### Staggered Animations
Used in: All major sections

```tsx
const containerVariants = {
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};
```

### Hover Effects
- **Scale**: `whileHover={{ scale: 1.05 }}`
- **Lift**: `whileHover={{ y: -8 }}`
- **Color Change**: Applied via class changes

---

## 📱 Responsive Design

### Breakpoints Used
- **Mobile**: < 640px (default styles)
- **sm**: 640px+
- **md**: 768px+
- **lg**: 1024px+
- **xl**: 1280px+

### Mobile-First Approach
- Components start with mobile styling
- Breakpoints add complexity for larger screens
- Grid layouts flow single-column on mobile

### Container Queries
- Container uses 100% width
- Max-widths applied via size prop
- Padding responsive via Tailwind

---

## 🎯 TypeScript Types

All components are fully typed with:
- `React.ReactNode` for children
- Proper interface definitions
- Optional and required props clearly marked
- HTML element type references where applicable

---

## 🚀 Performance Considerations

- **Client Components**: Only sections that need interactivity are marked 'use client'
- **Lazy Animation**: Animations use `whileInView` to trigger only when visible
- **GPU Acceleration**: Transform and opacity animations (GPU-friendly)
- **No Layout Shifts**: All sizes are predefined
- **Code Splitting**: Each component is separately imported

---

## 🔐 Accessibility

All components include:
- Semantic HTML (proper heading hierarchy)
- Color contrast (WCAG AA compliant)
- Focus states (via Tailwind)
- Alt text ready (img components)
- ARIA labels where needed

---

**Last Updated**: December 25, 2025
