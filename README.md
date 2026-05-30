# ShopSphere - Multi-Vendor E-Commerce Platform

ShopSphere is a modern, premium-designed multi-vendor e-commerce Single Page Application (SPA) built with React and Vite. It is designed to allow multiple independent vendors to manage their own products, while providing customers with a seamless, high-quality shopping experience.

## 🚀 Tech Stack

- **Frontend Framework:** React 18
- **Build Tool:** Vite
- **Routing:** React Router v6
- **Styling:** Vanilla CSS (Custom Design System)
  - Features a custom dark-glassmorphism aesthetic.
  - Utilizes CSS variables for consistent theming.
  - Responsive layouts using Flexbox and CSS Grid.
- **Icons:** Lucide React
- **Backend/Database Integration:** Local `json-server` with simulated `dummyData` fallbacks

## ✨ Features

### 1. Premium UI/UX Design
- **Glassmorphism:** Elegant, frosted-glass components over dynamic gradient backgrounds.
- **Micro-animations:** Smooth hover effects on product cards and buttons for an engaging user experience.
- **Typography:** Uses the modern and highly legible "Outfit" font family from Google Fonts.

### 2. Multi-Vendor Architecture
- **Vendor Dashboard:** A dedicated, protected route (`/vendor`) where vendors can add, edit, and manage their product catalogs.
- **Data Isolation:** Products are strictly tied to vendor accounts via email. A vendor will only see and manage their own products. 
- **Empty States:** Clear UI indicators when a newly registered vendor has no products.

### 3. User Authentication
- **Login/Register System:** A dedicated `/login` page handling both new user registrations and returning user logins.
- **Protected Routes:** The application automatically redirects unauthorized users away from sensitive areas (like the Vendor Dashboard) to the login page.
- **Session Persistence:** Authentication state is locally persisted across browser refreshes.

### 4. Shopping Experience
- **Product Catalog:** A responsive grid displaying all trending products.
- **Product Details:** Dedicated product pages (`/product/:id`) showcasing full images, descriptions, and pricing.
- **Shopping Cart:** Real-time cart state management that calculates totals, allows item removal, and simulates a successful checkout process. Cart data persists in local storage.

## 📂 Project Structure

```text
d:/Project/
├── index.html           # Vite Entry Point
├── package.json         # Dependencies & Scripts
├── vite.config.js       # Vite Configuration
└── src/
    ├── main.jsx         # React DOM Render
    ├── App.jsx          # Main App Component & Router Configuration
    ├── index.css        # Global Styles and Design System
    ├── components/      # Reusable UI Components
    │   ├── Header.jsx   # Top Navigation Bar
    │   ├── Footer.jsx   # Site Footer
    │   └── ProductCard.jsx # Reusable Card for Products
    ├── pages/           # Route Components
    │   ├── Home.jsx         # Landing Page & Catalog
    │   ├── ProductDetail.jsx# Single Product View
    │   ├── Cart.jsx         # Shopping Cart
    │   ├── Login.jsx        # Auth Forms
    │   └── Vendor.jsx       # Protected Vendor Dashboard
    └── lib/             # Utilities and Data
        ├── dummyData.js # Simulated Database Records
      └── (no remote client)  # Uses `src/lib/api.js` with local json-server
```

### Detailed File Breakdown

- **`index.html`**: The main entry point for Vite. It provides the base HTML document structure and loads the React application via `<script type="module" src="/src/main.jsx"></script>`.
- **`src/main.jsx`**: The entry script that bootstraps the React application by mounting `App.jsx` into the DOM (`#root`) and wrapping it in React StrictMode. It also imports the global CSS.
- **`src/App.jsx`**: The core component that handles application routing (using `react-router-dom`) and global state management (managing the user's cart and authentication status using local storage).
- **`src/index.css`**: Contains all global styling, defining the custom dark-glassmorphism theme, CSS variables for colors, spacing, typography, and responsive grid layouts.
- **`src/components/Header.jsx`**: The top navigation bar component. It dynamically changes its links depending on whether a user is logged in (showing "Logout" and "Vendor Dashboard" if logged in, or "Login" otherwise).
- **`src/components/Footer.jsx`**: A simple, reusable footer component displayed at the bottom of all pages.
- **`src/components/ProductCard.jsx`**: A reusable UI component that renders individual products (image, title, price, description) and handles the "Add to Cart" functionality on the Home and Vendor pages.
- **`src/pages/Home.jsx`**: The landing page of the application containing a hero banner and a grid of all trending products available in the database (or dummy data).
- **`src/pages/ProductDetail.jsx`**: A dynamically routed page (`/product/:id`) that fetches and displays the full details of a specific product based on its ID.
- **`src/pages/Cart.jsx`**: The shopping cart view. It calculates the total price of all items in the global cart state and handles the simulated checkout logic.
- **`src/pages/Login.jsx`**: The authentication page containing a togglable form for User Login or Registration. It uses a simulated auth flow and redirects the user to the vendor dashboard upon success.
- **`src/pages/Vendor.jsx`**: A protected dashboard for authenticated vendors. It filters the global product list to only display products matching the logged-in vendor's email and contains the form to add new products.
- **`src/lib/dummyData.js`**: An array of placeholder product objects representing our database records, pre-assigned to dummy vendor email addresses.
- **`src/lib/api.js`**: Data access utilities that call a local API (`json-server`) and fallback to `dummyData` when needed.

## 🛠️ Setup and Installation

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run the Development Server:**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

3. **Remote DB Integration (Optional):**
   - This starter uses `src/lib/api.js` to call a local `json-server` at `http://localhost:5000`.
   - To hook a remote DB, replace the fetch calls in `src/lib/api.js` with your chosen client.

## 👥 Usage Flow

1. **Customer View:** Browse the home page, click on a product to view its details, add it to the cart, and proceed to the simulated checkout.
2. **Vendor Registration:** Click "Login", switch to "Register", and create a new account (e.g., `new@vendor.com`).
3. **Vendor Dashboard:** After registering, you will be redirected to the Vendor Dashboard where you will see "0 products" since it's a new account.
4. **Existing Vendors:** Log in with `tech@vendor.com` to see the products specifically assigned to that dummy account.
