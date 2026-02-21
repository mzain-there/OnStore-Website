# OnStore E-commerce Website

A sleek, static promotional website for **OnStore**, an online lifestyle and fashion store. The project showcases a modern design using Tailwind CSS and vanilla JavaScript, featuring product listings, a contact/login page, and informational content.

---

## 🧩 Project Structure

```
OnStore E-commerce Website/
├── about.html          # "Our Story" page with company philosophy and locations
├── contact.html        # Contact/login interface and communication details
├── index.html          # Homepage with featured products and services
├── script.js           # JavaScript for modal interactions and form handling
├── images/             # Asset directory containing product and location images
└── README.md           # This documentation file
```

---

## ✨ Features

- **Responsive layout** built with Tailwind CSS
- **Animated modals** for add-to-cart confirmation and login success
- **Product grid** with sample items on the homepage
- **Contact/Login form** enabling a simulated login experience
- **Smooth navigation** between pages (Home, Contact Us, Our Story)
- **Vanilla JS logic** handling user interactions and URL parameter passing

---

## 🚀 Getting Started

Since this is a static HTML/CSS/JS site, deployment is straightforward:

1. Clone or download the project files to your local machine.
2. Open any `.html` file in a web browser (e.g. drag `index.html` to Chrome).
3. The site requires no build tools or servers; it runs entirely client-side.

Optionally, you may serve the folder through a simple HTTP server for a realistic experience:

```bash
# Using Python 3
python -m http.server 8000

# Or using Node.js
npx serve .
```

Then navigate to `http://localhost:8000/index.html`.

---

## 🛠 Customization

- **Styles**: Edit Tailwind utility classes directly in HTML or configure the CDN script for extensions.
- **Content**: Update product details, pricing, or text by editing the HTML files.
- **Scripts**: Modify `script.js` to extend functionality (e.g., integrate with a backend or local storage).
- **Assets**: Replace images in the `images/` directory with your own visuals.

---

## 📁 Workspace Notes

This repository is intended as a template or prototype. For a production-ready e-commerce system, consider:

- Adding a backend service or CMS
- Implementing secure authentication and payment processing
- Using a bundler and module system for JavaScript
- Integrating with APIs for product management and analytics

---

## 📜 License

This project is provided as-is for learning and demonstration purposes. No specific license is included; feel free to adapt it for your own use.

---

Thanks for checking out OnStore! Feel free to reach out if you need assistance or want to collaborate.