# E-Commerce Frontend

A modern, responsive React-based e-commerce frontend application with product browsing, shopping cart, and category filtering capabilities.

## 🎯 Features

- **Product Browsing**: Browse products across multiple categories (Men, Women, Kids)
- **Shopping Cart**: Add/remove items, view cart totals with real-time calculations
- **Category Filtering**: Filter products by gender category with banner displays
- **Product Details**: View detailed information about individual products
- **User Authentication**: Login and signup functionality
- **Promo Codes**: Apply discount codes (SAVE10, SAVE20) at checkout
- **Responsive Design**: Mobile-friendly interface optimized for all screen sizes
- **Shipping Calculation**: Automatic shipping fee calculation based on cart subtotal
- **Cart Persistence**: Context-based state management for cart items

## 🛠️ Tech Stack

- **React 19.2.6** - UI framework
- **React Router 7.15.0** - Client-side routing
- **React Context API** - State management
- **CSS3** - Responsive styling
- **React Scripts 5.0.1** - Build tooling

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## 🚀 Getting Started

### Installation

1. Clone the repository:

```bash
git clone https://github.com/nishant8105-tech/frontend.git
cd frontend
```

2. Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm start
```

The application will open at [http://localhost:3000](http://localhost:3000) in your browser. The page reloads automatically when you make changes.

### Build for Production

Create an optimized production build:

```bash
npm run build
```

The build folder will contain the production-ready files ready for deployment.

### Run Tests

Launch the test runner:

```bash
npm test
```

## 📁 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Navbar/
│   └── items/
├── pages/              # Page components
│   ├── Shop.jsx
│   ├── ShopCategory.jsx
│   ├── Product.jsx
│   ├── LoginSignup.jsx
│   └── Cart.jsx
├── context/            # Context for state management
│   └── ShopContext.jsx
├── assets/             # Images, icons, and other static assets
│   └── Frontend_Assets/
├── Breadcrums/         # Breadcrumb navigation component
├── Description/        # Product description components
├── App.js              # Main App component
├── App.css             # Global styles
└── index.js            # Entry point
```

## 🔄 App Routes

| Route                 | Component    | Description                 |
| --------------------- | ------------ | --------------------------- |
| `/`                   | Shop         | Home page with all products |
| `/shop`               | Shop         | Products listing            |
| `/mens`               | ShopCategory | Men's products              |
| `/womens`             | ShopCategory | Women's products            |
| `/kids`               | ShopCategory | Kids' products              |
| `/product/:ProductId` | Product      | Individual product details  |
| `/login`              | LoginSignup  | Login/Signup page           |
| `/cart`               | Cart         | Shopping cart               |

## 🛒 Cart Features

- **Add to Cart**: Increase quantity of products
- **Remove from Cart**: Decrease quantity or delete items
- **Real-time Calculation**: Subtotal, shipping fees, and discounts calculated automatically
- **Promo Codes**: Apply discount codes for special offers
- **Empty Cart Handling**: Friendly message when cart is empty

### Promo Codes

- `SAVE10` - 10% discount
- `SAVE20` - 20% discount

## 📱 Responsive Breakpoints

The application is optimized for:

- Desktop (1024px and above)
- Tablet (768px - 1023px)
- Mobile (480px - 767px)
- Small Mobile (below 480px)

## 🐛 Bug Fixes

### Recent Fixes

- Fixed blank cart page issue caused by null reference in `getTotalCartAmount()` function
- Added null checking for product lookups to handle missing products gracefully

## 📦 Dependencies

```json
{
  "react": "^19.2.6",
  "react-dom": "^19.2.6",
  "react-router-dom": "^7.15.0",
  "react-scripts": "5.0.1"
}
```

## 🚢 Deployment

The application can be deployed to various platforms:

- **Vercel**: Direct GitHub integration
- **Netlify**: Build from GitHub
- **GitHub Pages**: Static hosting
- **Traditional Hosting**: Use the `build` folder

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📧 Contact

For questions or suggestions, please reach out to the project maintainer.

## 🔗 Related Repositories

- [Backend API](https://github.com/nishant8105-tech/backend) - E-commerce backend server

---

**Happy Shopping!** 🛍️
