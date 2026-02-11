# Stackly - Premium Fitness Equipment E-Commerce Template

Welcome to **Stackly**, a modern, responsive, and performance-optimized e-commerce template designed for fitness equipment stores. Built with **HTML5**, **Tailwind CSS**, and **Vanilla JavaScript**, it offers a premium user experience with dark mode support, interactive dashboards, and SEO-ready structure.

---

## 📚 Table of Contents
1. [Installation Guide](#1-installation-guide)
2. [Customization Guide](#2-customization-guide)
3. [Page Structure](#3-page-structure)
4. [Credits & Resources](#4-credits--resources)
5. [Changelog](#5-changelog)
6. [Support](#6-support)

---

## 1. Installation Guide

This template is built with standard web technologies and requires no complex build tools to get started.

### Option A: Quick Start (Browser)
1.  Unzip the downloaded folder.
2.  Double-click `index.html` to open it in your default web browser.

### Option B: Local Development Server (Recommended)
For the best experience (especially for smooth navigation and testing), use a local server:
1.  **VS Code Live Server**:
    *   Open the project folder in Visual Studio Code.
    *   Install the "Live Server" extension.
    *   Right-click `index.html` and select "Open with Live Server".
2.  **Python SimpleHTTPServer**:
    *   Open your terminal/command prompt in the project folder.
    *   Run: `python -m http.server 8000`
    *   Open `http://localhost:8000` in your browser.

---

## 2. Customization Guide

### 🎨 Colors & Fonts
The template uses **Tailwind CSS** (via CDN for simplicity) and **CSS Variables** for easy theming.

**To change the primary color:**
1.  Open `assets/css/style.css`.
2.  Locate the `:root` and `.dark` variables at the top of the file.
3.  Update the `--primary-*` hex codes to your brand colors.

```css
:root {
    /* Example: Changing to Blue */
    --primary-50: #eff6ff;
    --primary-500: #3b82f6; /* Main Brand Color */
    --primary-900: #1e3a8a;
    /* ... update other shades ... */
}
```

**To change fonts:**
1.  Open the HTML files (e.g., `index.html`).
2.  Update the Google Fonts `<link>` tag in the `<head>` section.
3.  Update the `font-family` in `assets/css/style.css` or `tailwind.config` script.

### 🖼️ Content & Images
*   **Images**: All images are stored in `assets/images/`. Replace files with your own, keeping the same filenames for instant updates, or update the `src` paths in the HTML.
*   **Text**: Edit the HTML files directly to change headings, paragraphs, and product details.

---

## 3. Page Structure

The template allows for a complete e-commerce flow:

**Public Pages:**
*   `index.html`: **Home Page** - Hero section, featured products, categories, and testimonials.
*   `products.html`: **Shop Page** - Grid view of products with sidebar filters (Categories, Price, Brands).
*   `product-details.html`: **Product Page** - Detailed view with image gallery, specs, and "Add to Cart".
*   `cart.html`: **Shopping Cart** - Review items, adjust quantities, and proceed to checkout.
*   `checkout.html`: **Checkout** - Shipping and payment forms (UI only).
*   `blog.html`: **Blog** - Fitness tips and articles grid.
*   `about.html` / `contact.html`: Company info and contact forms.
*   `login.html` / `signup.html`: Authentication pages.

**User User & Admin:**
*   `account.html`: **User Dashboard** - Order history, wishlist, profile settings, mentions.
*   `dashboard-admin.html`: **Admin Panel** - Overview stats, user management, product/content management system.

**Utility:**
*   `robots.txt`: SEO directives for crawlers.
*   `sitemap.xml`: Site map for search engines.

---

## 4. Credits & Resources

*   **Framework**: [Tailwind CSS](https://tailwindcss.com/) (Utility-first CSS framework)
*   **Icons**: [Font Awesome 6](https://fontawesome.com/) (Scalable vector icons)
*   **Fonts**: [Google Fonts](https://fonts.google.com/) (Outfit typeface)
*   **Images**: [Unsplash](https://unsplash.com/) (Royalty-free placeholder images)
*   **Animations**: Custom CSS animations & Tailwind utilities.

---

## 5. Changelog

### Version 1.0.0 (February 2026)
*   ✅ Initial Release
*   ✅ Complete E-commerce UI (Home, Shop, Product, Cart, Checkout)
*   ✅ User & Admin Dashboards
*   ✅ Dark Mode Support
*   ✅ Mobile Responsive Design
*   ✅ SEO Optimization (Sitemap, Robots.txt, Semantic HTML)
*   ✅ Performance Optimization (Lazy Loading)

---

## 6. Support

If you need help or run into any issues:

1.  **Check the Documentation**: Review the installation and customization steps above.
2.  **Contact Support**: For technical support or customization requests, please contact our support team at [support@stackly.com](mailto:support@stackly.com).

Thank you for choosing Stackly! 🚀
