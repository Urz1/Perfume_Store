# Æther & Essence - Luxury Fragrance E-Commerce

A sophisticated luxury fragrance e-commerce platform built with modern web technologies.

## Project Overview

Æther & Essence is a luxury fragrance house website featuring:
- Olfactory Compass for personalized fragrance discovery
- Sample discovery program
- Shopping cart and wishlist functionality
- User authentication and wardrobe management
- Scent memoirs and journal entries

## Tech Stack

- **React 18** with TypeScript
- **Vite** for lightning-fast builds
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Router** for routing
- **Radix UI** for accessible components

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm or bun package manager

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to the project directory
cd scented-stories

# Install dependencies
npm install
# or
bun install

# Start development server
npm run dev
# or
bun run dev
```

The application will be available at `http://localhost:8080`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode

## Features

### Core Functionality
- **Olfactory Compass**: Personalized fragrance discovery based on mood, season, and intensity preferences
- **Shopping Cart**: Full e-commerce cart with quantity management
- **User Authentication**: Mock authentication system (ready for backend integration)
- **Wardrobe Management**: Save and track fragrance collections
- **Sample Ritual**: Discovery program for trying fragrances before purchasing
- **Journal/Library**: Scent memoirs and stories

### Technical Features
- Lazy loading and code splitting for optimal performance
- SEO optimization with meta tags and OpenGraph support
- Error boundaries for graceful error handling
- TypeScript strict mode for type safety
- Responsive design for all devices
- Accessible components (WCAG compliant)
- State management with React Context
- Data abstraction layer for easy API integration

## Project Structure

```
src/
├── components/
│   ├── common/          # Reusable components (ErrorBoundary, SEO, etc.)
│   ├── layout/          # Layout components (Navigation, Footer)
│   ├── sections/        # Page sections (Hero, Featured, etc.)
│   └── ui/              # Shadcn UI components
├── contexts/            # React Context providers (Cart, Auth, Compass)
├── data/                # Data layer (fragrances, moods, journal)
├── hooks/               # Custom React hooks
├── lib/                 # Utilities and constants
├── pages/               # Page components
└── types/               # TypeScript type definitions
```

## Deployment

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` directory.

### Deploy to Vercel

```bash
vercel
```

### Deploy to Netlify

```bash
netlify deploy
```

## Contributing

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed development instructions.

## Documentation

- [FIXES_APPLIED.md](FIXES_APPLIED.md) - Comprehensive list of improvements and fixes
- [SETUP_GUIDE.md](SETUP_GUIDE.md) - Development setup and usage guide

## License

Private - All rights reserved
