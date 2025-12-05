# Paradise Nursery 🌱

> **Branch:** `main` (Original Version)

> Live Demo: [Preview](https://nalpot.github.io/e-plantShopping)

A React-based e-commerce web application for browsing and purchasing plants. This is the original implementation using traditional CSS files and component structure.

## 🌿 Overview

Paradise Nursery is a clean, functional plant shopping application featuring a landing page, product catalog organized by categories, and a fully functional shopping cart with Redux state management.

## ✨ Features

- **Landing Page**: Eye-catching hero section with company information
- **Product Catalog**: Browse plants organized by 5 categories
    - Air Purifying Plants
    - Aromatic Fragrant Plants
    - Insect Repellent Plants
    - Medicinal Plants
    - Low Maintenance Plants
- **Shopping Cart**: Add, remove, and manage plant quantities
- **Redux State Management**: Centralized cart state
- **Responsive Design**: Mobile and desktop support

## 🛠️ Tech Stack

```
- React 18
- Redux Toolkit
- Vite
- Custom CSS
- React Redux
```

## 📁 Project Structure

```
e-plantShopping/
├── public/
├── src/
│   ├── App.jsx                # Main application component
│   ├── App.css                # Landing page styles
│   ├── AboutUs.jsx            # Company information component
│   ├── AboutUs.css            # About Us styles
│   ├── ProductList.jsx        # Product catalog component
│   ├── ProductList.css        # Product list and card styles
│   ├── CartItem.jsx           # Shopping cart component
│   ├── CartItem.css           # Cart item styles
│   ├── CartSlice.jsx          # Redux cart slice
│   ├── store.js               # Redux store configuration
│   ├── main.jsx               # Application entry point
│   └── index.css              # Global styles
├── index.html
├── package.json
├── vite.config.js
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

3. **Install dependencies**
```bash
npm install
```

4. **Run development server**
```bash
npm run dev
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

## 📦 Deployment to GitHub Pages

### Step 1: Configure Vite

Create or update `vite.config.js`:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/e-plantShopping/',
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
    "deploy": "npm run build && gh-pages -d dist"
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

Your site will be live at: `https://<your-username>.github.io/e-plantShopping/`

## 🎨 Component Overview

### App.jsx
Main application controller managing view state (landing/products/cart).

### AboutUs.jsx
Displays company mission and values on the landing page.

### ProductList.jsx
- Renders all plant categories and products
- Handles "Add to Cart" functionality
- Manages navigation between views
- Contains plant data array

### CartItem.jsx
- Displays cart items
- Quantity increment/decrement controls
- Remove item functionality
- Total price calculation
- Continue shopping and checkout buttons

### CartSlice.jsx
Redux slice managing cart state:
- `addItem`: Add product to cart or increment quantity
- `removeItem`: Remove product from cart
- `updateQuantity`: Update product quantity

## 📱 Responsive Design

### Breakpoints

- **Mobile**: < 768px
- **Desktop**: > 768px

### Mobile Optimizations

- Stacked layout for product cards
- Responsive navigation
- Touch-friendly buttons
- Optimized image sizes

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run deploy` | Deploy to GitHub Pages |

## 🐛 Known Issues

1. **Overflow Issues**: Some CSS conflicts may prevent proper scrolling in certain scenarios
2. **Multiple CSS Files**: Styling spread across multiple files can make maintenance challenging
3. **Limited Mobile Optimization**: Basic responsive design implementation

**Note**: These issues are addressed in the `tailwind-support` branch.

## 🔄 Upgrade Path

Want modern development experience with better responsive design? Check out the `tailwind-support` branch:

```bash
git checkout tailwind-support
```

Features in the refactored branch:
- Tailwind CSS for utility-first styling
- Better component organization
- Enhanced responsive design
- Fixed overflow issues
- Improved maintainability

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m 'Add your feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the [Apache-2.0 License](LICENSE).

## 🙏 Acknowledgments

- Plant images from [Pixabay](https://pixabay.com) and [Unsplash](https://unsplash.com)
- Built with [Vite](https://vitejs.dev) and [React](https://react.dev)
- State management with [Redux Toolkit](https://redux-toolkit.js.org)

## 📚 Documentation

- [React Documentation](https://react.dev)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org)
- [Vite Documentation](https://vitejs.dev)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)

---

**Looking for the modernized version?** Switch to the `tailwind-support` branch for Tailwind CSS integration and improved architecture.
