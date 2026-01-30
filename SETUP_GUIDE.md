# 🚀 SETUP & RUN GUIDE - Æther & Essence

## ⚡ Quick Start

### 1. Install Dependencies

First, you need to enable script execution in PowerShell (if not already enabled):

```powershell
# Run PowerShell as Administrator and execute:
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Then install dependencies:

```bash
# Using npm
npm install

# Or using bun (if installed)
bun install
```

### 2. Install Missing Package

We added `react-helmet-async` for SEO. Install it:

```bash
npm install react-helmet-async

# Or
bun add react-helmet-async
```

### 3. Run Development Server

```bash
npm run dev

# Or
bun run dev
```

The app will be available at `http://localhost:8080`

---

## 🔍 What Changed - Executive Summary

### Critical Architectural Improvements

1. **TypeScript Strict Mode** - Enabled full type safety
2. **Data Abstraction Layer** - All data centralized in `src/data/`
3. **State Management** - Cart, Auth, and Compass contexts
4. **Error Handling** - Global error boundary
5. **Performance** - Lazy loading, code splitting
6. **SEO** - Meta tags, OpenGraph, Twitter Cards
7. **Cart System** - Full shopping cart functionality
8. **Auth System** - User authentication (mock)

### File Structure Changes

```
src/
├── components/
│   ├── common/               # NEW
│   │   ├── ErrorBoundary.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── ProtectedRoute.tsx
│   │   └── SEO.tsx
│   ├── layout/
│   ├── sections/
│   └── ui/
├── contexts/                 # NEW
│   ├── AuthContext.tsx
│   ├── CartContext.tsx
│   └── CompassContext.tsx
├── data/                     # NEW
│   ├── fragrances.ts
│   ├── compass.ts
│   ├── journal.ts
│   └── ritual.ts
├── types/                    # NEW
│   └── index.ts
├── lib/
│   ├── constants.ts          # NEW
│   └── utils.ts
├── pages/
│   ├── Cart.tsx              # NEW
│   └── ... (all existing)
└── ...
```

---

## 📝 Testing Checklist

### Before Committing/Deploying, Test:

- [ ] **Home Page** - All sections load correctly
- [ ] **Navigation** - Cart icon shows count, hamburger works
- [ ] **Cart** - Add items, update quantities, remove items
- [ ] **Atelier** - Browse fragrances, filter by family
- [ ] **Compass** - Select moods, navigate through steps
- [ ] **Library** - View journal entries
- [ ] **Ritual** - Select samples
- [ ] **Wardrobe** - Empty state shows (auth not implemented fully)
- [ ] **Mobile** - All pages responsive
- [ ] **TypeScript** - Run `npm run build` to check for errors

---

## 🐛 Known Issues & Next Steps

### TypeScript Errors

You will see TypeScript errors now that strict mode is enabled. This is GOOD - it's catching bugs!

**Common errors to fix:**

1. **Implicit any types** - Add explicit types to function parameters
2. **Possibly null** - Add null checks or optional chaining
3. **Unused variables** - Remove or use them

**Fix them one by one:**

```typescript
// Before (error)
const handleClick = (item) => { ... }

// After (fixed)
const handleClick = (item: Fragrance) => { ... }

// Before (error)
const value = user.name;

// After (fixed)
const value = user?.name ?? 'Guest';
```

### Incomplete Pages

These pages need to be updated to use the data layer:

- [ ] `src/pages/Compass.tsx` - Integrate CompassContext
- [ ] `src/pages/Ritual.tsx` - Use fragrances from data layer
- [ ] `src/pages/Library.tsx` - Use journalEntries from data layer
- [ ] `src/pages/Wardrobe.tsx` - Complete with auth integration
- [ ] `src/pages/Perfumers.tsx` - Add content
- [ ] `src/pages/Gift.tsx` - Add content
- [ ] `src/pages/Refill.tsx` - Add content
- [ ] `src/pages/Care.tsx` - Add content

### Auth Implementation

Currently, auth is mock. To complete:

1. Create login modal
2. Create signup modal
3. Hook up to real backend (future)
4. Add password validation
5. Add email verification

---

## 🎨 How to Use New Features

### Adding Items to Cart

```typescript
import { useCart } from "@/contexts/CartContext";

function MyComponent() {
  const { addToCart } = useCart();
  
  const handleAddToCart = () => {
    addToCart(fragrance, 'full-bottle'); // or 'sample'
  };
  
  return <button onClick={handleAddToCart}>Add to Cart</button>;
}
```

### Using Auth

```typescript
import { useAuth } from "@/contexts/AuthContext";

function MyComponent() {
  const { isAuthenticated, user, addToWardrobe } = useAuth();
  
  if (!isAuthenticated) {
    return <p>Please sign in</p>;
  }
  
  return <p>Welcome, {user?.name}!</p>;
}
```

### Adding SEO to Pages

```typescript
import { SEO } from "@/components/common/SEO";

function MyPage() {
  return (
    <>
      <SEO 
        title="Page Title"
        description="Page description for search engines"
        keywords="keyword1, keyword2, keyword3"
      />
      <main>
        {/* Page content */}
      </main>
    </>
  );
}
```

### Using Data Layer

```typescript
import { fragrances, getFragranceById } from "@/data/fragrances";
import { moods } from "@/data/compass";
import { SAMPLE_SET_PRICE } from "@/data/ritual";

// Use directly
const allFragrances = fragrances;

// Use utility function
const fragrance = getFragranceById('noir-absolu');

// Use constants
const price = SAMPLE_SET_PRICE; // 60
```

---

## 🔧 Development Workflow

### 1. Start Development Server
```bash
npm run dev
```

### 2. Make Changes
- Edit files in `src/`
- Hot reload will update automatically

### 3. Check for TypeScript Errors
```bash
npm run build
```

### 4. Run Linter
```bash
npm run lint
```

### 5. Run Tests (when written)
```bash
npm run test
```

---

## 📦 Build for Production

```bash
# Create optimized build
npm run build

# Preview production build
npm run preview
```

Build output will be in `dist/` folder.

---

## 🚀 Deployment

### Deploying to Vercel

**Vercel:**
```bash
vercel
```

**Netlify:**
```bash
netlify deploy
```

**Custom Server:**
- Upload `dist/` folder
- Serve with nginx/apache
- Ensure client-side routing works (404 fallback to index.html)

---

## 🎯 Performance Optimization Tips

### Images
- Add actual images to `src/assets/`
- Use WebP format
- Optimize with tools like TinyPNG
- Add `loading="lazy"` to off-screen images

### Bundle Size
- Check with: `npm run build` (shows size breakdown)
- Import Lucide icons individually: `import { ShoppingBag } from 'lucide-react'`
- Remove unused UI components from shadcn

### Lighthouse Score
```bash
# Run Lighthouse audit
npm run build
npm run preview
# Then run Lighthouse in Chrome DevTools
```

**Target scores:**
- Performance: > 90
- Accessibility: > 95
- Best Practices: > 95
- SEO: > 90

---

## 🔐 Security Notes

### Current State (Mock)
- Authentication is mock (localStorage only)
- No real password hashing
- No token management
- Cart is client-side only

### Production Requirements
- Implement real authentication backend
- Use JWT or session tokens
- Hash passwords with bcrypt
- Implement CSRF protection
- Add rate limiting
- Validate all inputs server-side

---

## 📚 Key Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| React | 18.3.1 | UI framework |
| TypeScript | 5.8.3 | Type safety |
| Vite | 5.4.19 | Build tool |
| Tailwind CSS | 3.4.17 | Styling |
| Framer Motion | 11.18.2 | Animations |
| React Router | 6.30.1 | Routing |
| Radix UI | Various | Accessible components |
| Lucide React | 0.462.0 | Icons |
| React Helmet Async | 2.0.5 | SEO |
| React Hook Form | 7.61.1 | Forms |
| Zod | 3.25.76 | Validation |

---

## 💡 Pro Tips

1. **Use TypeScript Autocomplete** - Press `Ctrl+Space` in VS Code for suggestions
2. **Search Codebase** - Use `Ctrl+Shift+F` to find all usages
3. **Format on Save** - Enable in VS Code settings
4. **Git Commits** - Commit often with clear messages
5. **Test on Real Devices** - Not just browser DevTools
6. **Check Console** - Watch for warnings/errors
7. **Read FIXES_APPLIED.md** - For detailed breakdown

---

## 🆘 Troubleshooting

### "Module not found" errors
```bash
npm install
```

### TypeScript errors everywhere
- This is expected! Fix them one by one
- Start with `src/pages/Index.tsx`
- Use `// @ts-expect-error` temporarily if needed (not recommended)

### Cart not persisting
- Check browser localStorage
- Cart doesn't persist to server yet (mock)

### Build fails
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Port already in use
- Change port in `vite.config.ts`
- Or kill the process using port 8080

---

## 📧 Support

- **Documentation:** See `FIXES_APPLIED.md`
- **Git History:** Check commit messages
- **Questions:** Review code comments

---

**Last Updated:** January 30, 2026  
**Version:** 2.0.0  
**Status:** 🟡 Development (70% Complete)

---

## 🎉 You're Ready!

Run `npm install && npm run dev` and start building! 🚀
