# Project Dependencies

## Summary

This project uses the latest stable versions of modern web development tools and libraries to ensure optimal performance, security, and developer experience.

## Production Dependencies

### Core Framework
- **next@16.1.1** - React framework with server-side rendering and static generation
- **react@19.2.3** - JavaScript library for building user interfaces
- **react-dom@19.2.3** - React DOM rendering library

### Animation & UI
- **framer-motion@12.23.26** - Production-ready animation library
- **lucide-react@0.562.0** - Beautiful & consistent icon library

### Styling
- **tailwindcss@4** - Utility-first CSS framework

### Utilities
- **clsx@^latest** - Utility for constructing className strings
- **class-variance-authority@^latest** - CSS-in-JS variant system

## Development Dependencies

### Build & Compilation
- **@tailwindcss/postcss@4** - PostCSS plugin for Tailwind
- **typescript@^5** - TypeScript language support

### Type Definitions
- **@types/node@^20** - Type definitions for Node.js
- **@types/react@^19** - Type definitions for React
- **@types/react-dom@^19** - Type definitions for React DOM

### Code Quality
- **eslint@^9** - JavaScript linter
- **eslint-config-next@16.1.1** - Next.js ESLint configuration

### Environment
- **node_modules/** - Automatically installed dependencies
- **package-lock.json** - Locked dependency versions for consistency

## Installation

All dependencies are automatically installed when you run:

```bash
npm install
```

## Version Management

To update dependencies:

```bash
# Check for updates
npm outdated

# Update a specific package
npm update package-name

# Update all packages
npm update
```

## Security

Dependencies are regularly audited for vulnerabilities:

```bash
npm audit
npm audit fix
```

## Node/NPM Versions

- **Node.js**: 18.x or higher
- **npm**: 9.x or higher

Verify your versions:
```bash
node --version
npm --version
```

## Bundle Size Impact

Approximate size impact of major dependencies:

- Next.js & React: ~50KB (gzipped)
- Framer Motion: ~80KB (gzipped)
- Tailwind CSS: ~15KB (gzipped, optimized)
- Lucide React: ~5KB (only imported icons)
- Other utilities: ~5KB (gzipped)

**Total Estimated**: ~155KB (optimized & gzipped)

## Peer Dependencies

No peer dependencies are required beyond React 19.x

## Compatibility

- **Browser Support**: Modern browsers (Chrome, Firefox, Safari, Edge)
- **ECMAScript**: ES2020+
- **Build Tool**: Turbopack (Next.js built-in, no additional config)
- **CSS**: CSS 3 with PostCSS 8+

## Optional Packages for Enhancement

To add features, consider these optional packages:

```bash
# Database access
npm install prisma @prisma/client

# Form validation
npm install zod react-hook-form

# Analytics
npm install @vercel/analytics

# Environment variables
npm install dotenv

# API calls
npm install axios

# State management
npm install zustand
```

## Lock File

The `package-lock.json` file should always be committed to version control to ensure consistent installations across machines and CI/CD environments.

## CI/CD Compatibility

These dependencies are fully compatible with:
- ✅ GitHub Actions
- ✅ GitLab CI
- ✅ Vercel
- ✅ Netlify
- ✅ AWS Amplify
- ✅ Any Docker-based CI/CD

---

**Last Updated**: December 25, 2025
