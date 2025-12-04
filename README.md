# Paradise Nursery 🌱

> **Branch:** `tailwind-support` (Refactored Version)

> Live Demo: [Preview](https://eplantshopping-tailwind.surge.sh)

A modern, refactored React e-commerce application for browsing and purchasing plants. Built with Tailwind CSS, improved architecture, and enhanced responsive design.

## 🌿 Overview

This is the modernized version of Paradise Nursery, featuring a complete refactor with Tailwind CSS, better component organization, and enterprise-level code standards. The application provides a seamless shopping experience across all devices.

## ✨ Features

- **Modern Landing Page**: Full-screen hero with smooth transitions
- **Product Catalog**: 5 plant categories with beautiful card layouts
  - Air Purifying Plants
  - Aromatic Fragrant Plants
  - Insect Repellent Plants
  - Medicinal Plants
  - Low Maintenance Plants
- **Advanced Shopping Cart**: Enhanced UI with better controls
- **Redux State Management**: Centralized, efficient state handling
- **Fully Responsive**: Mobile-first design with Tailwind breakpoints
- **Performance Optimized**: Clean code with minimal bundle size

## 🛠️ Tech Stack

```
- React 18
- Redux Toolkit
- Vite
- Tailwind CSS 3.4+
- PostCSS
- Autoprefixer
- React Redux
```

## 📁 Project Structure

```
e-plantShopping/
├── public/
├── src/
│   ├── components/
│   │   ├── CartItem.jsx      # Shopping cart view and logic
│   │   ├── Navbar.jsx        # Top navigation bar
│   │   └── ProductCard.jsx   # Individual plant display component
│   ├── pages/
│   │   ├── AboutUs.jsx       # Company description component
│   │   ├── LandingPage.jsx   # Entry page with Hero section
│   │   └── ProductList.jsx   # Main catalog page with plant data
│   ├── store/
│   │   └── CartSlice.jsx     # Redux slice for cart actions
│   ├── App.jsx               # Main application controller
│   ├── index.css             # Tailwind imports and global styles
│   └── main.jsx              # Application entry point & Redux Provider
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/nalpot/e-plantShopping.git
cd e-plantShopping
```

2. **Checkout tailwind-support branch**
```bash
git checkout tailwind-support
```

3. **Install dependencies**
```bash
npm install
```

4. **Install Tailwind CSS** (if not already in package.json)
```bash
npm install -D tailwindcss@^3.4.0 postcss autoprefixer
```

5. **Run development server**
```bash
npm run dev
```

6. **Open in browser**
```
http://localhost:5173/<your-public-path>
```

### Build for Production

```bash
npm run build
```

The build output will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## ⚙️ Tailwind CSS Configuration

### tailwind.config.js

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### postcss.config.js

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

### src/index.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## 📦 Deployment to GitHub Pages

### Step 1: Configure Vite

Update `vite.config.js`:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',
})
```

### Step 2: Install gh-pages

```bash
npm install -D gh-pages
```

### Step 3: Add Deploy Scripts

Update `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

### Step 4: Deploy

```bash
npm run deploy
```

### Step 5: Enable GitHub Pages

1. Go to repository **Settings** → **Pages**
2. Source: Select **gh-pages** branch
3. Click **Save**

Your site will be live at: `https://<your-username>.github.io/<your-repository>/`

## 🎨 Component Overview

### App.jsx
Main application controller managing view state with conditional rendering for landing, products, and cart views.

**Key Features:**
- View state management (landing/products/cart)
- Conditional overflow handling for smooth scrolling
- Cart count calculation
- Navigation between views

### Pages

#### LandingPage.jsx
Full-screen hero section with background image overlay.

**Features:**
- Responsive hero layout
- AboutUs integration on desktop
- Call-to-action button
- Smooth transition to product catalog

#### ProductList.jsx
Main catalog displaying all plant categories.

**Features:**
- Plant data management (5 categories, 30+ plants)
- Responsive grid layout (1/2/3 columns)
- Category headers with styling
- Integration with ProductCard components

#### AboutUs.jsx
Company mission and information display.

**Features:**
- Justified text layout
- Responsive padding
- Clean typography

### Components

#### Navbar.jsx
Top navigation bar with logo and cart.

**Features:**
- Logo with company tagline
- Plants navigation link
- Cart icon with live count badge
- Responsive layout (column on mobile, row on desktop)

#### ProductCard.jsx
Individual plant display component.

**Features:**
- Product image with cover fit
- Plant name and description
- Price display
- Add to cart button with disabled state
- Hover effects and transitions

#### CartItem.jsx
Shopping cart view with item management.

**Features:**
- Cart item list with images
- Quantity controls (increment/decrement)
- Remove item functionality
- Total price calculation per item
- Overall cart total display
- Continue shopping and checkout buttons
- Responsive card layout

### Store

#### CartSlice.jsx
Redux slice for cart state management.

**Actions:**
- `addItem`: Add product or increment quantity
- `removeItem`: Remove product from cart
- `updateQuantity`: Update specific quantity

## 📱 Responsive Design

### Tailwind Breakpoints

| Breakpoint | Screen Size | Columns | Description |
|------------|-------------|---------|-------------|
| `default` | < 640px | 1 | Mobile phones |
| `sm` | ≥ 640px | 2 | Large phones, small tablets |
| `md` | ≥ 768px | 2 | Tablets |
| `lg` | ≥ 1024px | 3 | Desktops, laptops |
| `xl` | ≥ 1280px | 3 | Large desktops |

### Responsive Features

**Navigation:**
- Stacks vertically on mobile
- Horizontal layout on desktop
- Cart badge scales appropriately

**Product Grid:**
- 1 column on mobile
- 2 columns on tablets
- 3 columns on desktop

**Cart Items:**
- Stacked layout on mobile
- Side-by-side on desktop
- Touch-friendly buttons

**Landing Page:**
- Single column on mobile
- Two-column layout on desktop (Hero + About)

## 🔧 Available Scripts

| Command             | Description                          |
|---------------------|--------------------------------------|
| `npm run dev`       | Start development server             |
| `npm run build`     | Build for production                 |
| `npm run preview`   | Preview production build             |
| `npm run predeploy` | Build for production before deployed |
| `npm run deploy`    | Deploy to GitHub Pages               |

## 🎯 Key Improvements Over Main Branch

### 1. Architecture
- **Better Organization**: Components separated by functionality
- **Pages vs Components**: Clear distinction between pages and reusable components
- **Store Folder**: Redux logic properly organized

### 2. Styling
- **Utility-First CSS**: Tailwind classes for rapid development
- **No CSS Files**: All styling in JSX (except global Tailwind imports)
- **Consistent Design**: Tailwind enforces design system

### 3. Responsive Design
```jsx
// Before (main branch): Multiple media query files
@media (max-width: 768px) { ... }

// After (tailwind-support): Inline responsive utilities
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
```

### 4. Component Composition
```jsx
// Reusable ProductCard component
<ProductCard
  plant={plant}
  onAddToCart={handleAddToCart}
  isInCart={isInCart(plant)}
/>
```

### 5. Fixed Issues
- ✅ Overflow scrolling problems resolved
- ✅ Better mobile experience
- ✅ Cleaner codebase
- ✅ Improved maintainability
- ✅ Faster development workflow

## 🎨 Styling Examples

### Product Card
```jsx
<div className="bg-white rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300">
  <img src={plant.image} alt={plant.name} className="w-full h-48 object-cover" />
  <div className="p-4">
    <h3 className="text-xl font-bold mb-2">{plant.name}</h3>
    <p className="text-gray-600 mb-3 text-sm">{plant.description}</p>
    <p className="text-red-500 text-xl font-bold mb-4">{plant.cost}</p>
  </div>
</div>
```

### Responsive Grid
```jsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Cards render here */}
</div>
```

### Button States
```jsx
<button
  className={`w-full py-2 px-4 rounded-lg transition-colors ${
    isInCart 
      ? 'bg-gray-400 cursor-not-allowed' 
      : 'bg-green-600 hover:bg-green-700 text-white'
  }`}
  disabled={isInCart}
>
  {isInCart ? 'Added to Cart' : 'Add to Cart'}
</button>
```

## 🐛 Troubleshooting

### Tailwind Classes Not Working

1. **Check Tailwind Installation**
```bash
npm list tailwindcss
```

2. **Verify Configuration Files**
- Ensure `tailwind.config.js` has correct content paths
- Check `postcss.config.js` exists
- Verify `@tailwind` directives in `index.css`

3. **Clear Cache and Rebuild**
```bash
rm -rf node_modules .vite
npm install
npm run dev
```

### Build Errors

**PostCSS Plugin Error:**
```bash
npm uninstall tailwindcss @tailwindcss/postcss
npm install -D tailwindcss@^3.4.0 postcss autoprefixer
```

### Deployment Issues

**Blank Page on GitHub Pages:**
- Verify `base` in `vite.config.js` matches repo name
- Check browser console for path errors
- Ensure `gh-pages` branch is selected in GitHub settings

## 🔄 Migration from Main Branch

If you want to migrate from the main branch:

1. **Backup Current Code**
```bash
git checkout main
git branch backup-main
```

2. **Switch to Tailwind Branch**
```bash
git checkout tailwind-support
```

3. **Install Dependencies**
```bash
npm install
```

4. **Compare Changes**
```bash
git diff main tailwind-support
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m 'Add your feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Open a Pull Request

### Coding Standards

- Use Tailwind utility classes (no custom CSS)
- Follow component-based architecture
- Maintain responsive design principles
- Write clean, readable code
- Use meaningful variable names

## 📄 License

This project is licensed under the [Apache-2.0 License](LICENSE).

## 🙏 Acknowledgments

- Plant images from [Pixabay](https://pixabay.com) and [Unsplash](https://unsplash.com)
- Built with [Vite](https://vitejs.dev) and [React](https://react.dev)
- State management with [Redux Toolkit](https://redux-toolkit.js.org)
- Styled with [Tailwind CSS](https://tailwindcss.com)

## 📚 Documentation

- [React Documentation](https://react.dev)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)

---

**Want to see the original version?** Check out the `main` branch for the traditional CSS implementation.
