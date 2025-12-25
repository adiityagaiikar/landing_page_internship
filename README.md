# Sammaut - Premium SaaS Landing Page

A world-class, production-ready landing page built with modern web technologies and best practices. Designed to match professional startup and SaaS standards with premium aesthetics and smooth animations.

## 🎯 Features

### Design & Aesthetics
- **Modern Dark Theme**: Professional dark-first design with subtle accent colors
- **Glassmorphism Cards**: Frosted glass effect with backdrop blur and soft borders
- **Smooth Animations**: Optimized Framer Motion animations with no performance impact
- **Responsive Design**: Mobile-first, fully responsive across all devices
- **Gradient Text**: Eye-catching gradient text for important headings

### Sections Included
1. **Hero Section** - Animated gradient background, strong headline, dual CTAs
2. **Social Proof** - Company logo grid with trust statement
3. **Features** - 6 feature cards with icons, hover animations, and scroll effects
4. **How It Works** - 3-step process with visual indicators
5. **Testimonials** - 4 customer testimonials with ratings
6. **Call-to-Action** - Final conversion section with bold messaging
7. **Footer** - Branded footer with navigation links and social icons

### Technology Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Inter (body), Space Grotesk (display)
- **Utilities**: clsx, class-variance-authority

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or npm 9+

### Installation

```bash
# Navigate to project directory
cd sammaut

# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at `http://localhost:3000`

## 📦 Project Structure

```
sammaut/
├── app/
│   ├── page.tsx              # Main landing page
│   ├── layout.tsx            # Root layout with fonts & metadata
│   └── globals.css           # Global styles & Tailwind setup
├── components/
│   ├── HeroSection.tsx       # Hero with animated gradient
│   ├── SocialProofSection.tsx # Company logos & trust
│   ├── FeaturesSection.tsx   # Feature cards with animations
│   ├── HowItWorksSection.tsx # Process steps
│   ├── TestimonialsSection.tsx # Customer testimonials
│   ├── CTASection.tsx        # Call-to-action
│   ├── Footer.tsx            # Footer with links & socials
│   ├── Primitives.tsx        # Reusable components (Container, Heading, Text)
│   └── Button.tsx            # Variant-based button component
├── lib/
│   └── utils.ts              # Utility functions (cn)
├── public/                   # Static assets
├── tailwind.config.ts        # Tailwind configuration
├── tsconfig.json             # TypeScript configuration
├── next.config.ts            # Next.js configuration
└── package.json              # Dependencies
```

## 🎨 Design System

### Colors
- **Primary**: Sky/Blue gradient (0ea5e9, 0284c7)
- **Background**: Slate 950 (#0f172a)
- **Text**: Slate 50 (#f1f5f9)
- **Accents**: Emerald, Violet, Purple

### Typography
- **Display Font**: Space Grotesk (headings)
- **Body Font**: Inter (body text, default)
- **Weight Range**: 300-700

### Components
- **Container**: Max-width 7xl with responsive padding
- **Section**: Full-width sections with background variants
- **Heading**: H1-H6 with gradient text option
- **Text**: Body, small, xs variants with muted option
- **Button**: Primary, secondary, ghost, outline variants with sm/md/lg/xl sizes

## 🔧 Customization

### Update Branding
1. Change logo in `components/Footer.tsx` (line ~40)
2. Update company name in layout and footer
3. Modify primary color by changing `from-sky-500` to desired color

### Modify Content
- Hero text: `components/HeroSection.tsx`
- Features: `components/FeaturesSection.tsx`
- Testimonials: `components/TestimonialsSection.tsx`
- Footer links: `components/Footer.tsx`

### Styling
All Tailwind utilities are available. For custom CSS:
1. Add to `app/globals.css` in the `@layer components` section
2. Use CSS classes in components
3. Override Tailwind classes with `!` prefix if needed

## 🚀 Deployment

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify
```bash
# Build the project
npm run build

# Deploy the .next folder to Netlify
# Or use Netlify CLI:
npm i -g netlify-cli
netlify deploy --prod --dir=.next
```

### Docker Deployment
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm ci && npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## ⚡ Performance Optimizations

- **Turbopack**: Fast builds and development with Next.js 16
- **Image Optimization**: Next.js automatic image optimization
- **Font Optimization**: Google Fonts with next/font
- **Code Splitting**: Automatic per-page code splitting
- **CSS Purging**: Unused CSS automatically removed in production
- **Animation Performance**: GPU-accelerated Framer Motion animations

### Build Metrics
```
✓ Compiled successfully
✓ TypeScript checked
✓ Static pages generated
Route: / (Static)
```

## 🎯 SEO Best Practices

- ✅ Semantic HTML structure
- ✅ Meta tags and viewport configuration
- ✅ Open Graph support ready
- ✅ Mobile-first responsive design
- ✅ Fast Core Web Vitals
- ✅ Accessibility considerations

## 🧪 Testing & Validation

### Code Quality
```bash
# Run ESLint
npm run lint

# Build for production
npm run build

# Start production server
npm start
```

### Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Component API

### Container
```tsx
<Container size="lg">Content</Container>
// Sizes: sm (max-w-2xl), md (max-w-4xl), lg (max-w-6xl), xl (max-w-7xl)
```

### Heading
```tsx
<Heading level={1} gradient align="center">Text</Heading>
// Levels: 1-6, gradient: boolean, align: left|center|right
```

### Button
```tsx
<Button variant="primary" size="lg">Click me</Button>
// Variants: primary, secondary, ghost, outline
// Sizes: sm, md, lg, xl
```

## 🔐 Security

- No console errors or warnings
- No hardcoded secrets
- XSS protection via React
- CSRF protection ready
- Content Security Policy compatible

## 📄 License

This project is provided as-is for educational and commercial use.

## 🤝 Support

For questions or issues:
1. Check Next.js documentation: https://nextjs.org
2. Review Tailwind CSS docs: https://tailwindcss.com
3. Framer Motion guide: https://www.framer.com/motion

## 🎉 What's Included

✅ Production-ready code  
✅ TypeScript for type safety  
✅ Responsive mobile design  
✅ Smooth animations & transitions  
✅ SEO optimized  
✅ Dark mode theme  
✅ Component library  
✅ Deployment ready  
✅ Zero console errors  
✅ Accessibility compliant  

---

**Built with ❤️ for modern SaaS companies**
