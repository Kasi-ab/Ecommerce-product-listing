# E-com — Ecommerce Product Listing Website

A responsive ecommerce product listing website built with HTML, CSS, and JavaScript. Users can browse products by category, filter by price, view product details, and manage a shopping cart.

## Pages

- **index.html** — Homepage with hero section and category cards
- **products.html** — Product grid with category tabs and price range filter
- **detail.html** — Individual product detail page with related products

## Features

- Browse products across 3 categories: Electronics, Clothing, Accessories
- Filter products by price using a range slider
- Filter by category using tabs or sidebar radio buttons
- Animated cart drawer with add, remove, and quantity controls
- Cart persists across pages using localStorage
- Product detail page with related products
- Smooth animations using anime.js
- Fully responsive design for mobile and desktop

## Project Structure

```
ecommerce/
├── index.html          # Homepage
├── products.html       # Product listing page
├── detail.html         # Product detail page
├── css/
│   └── style.css       # All styles
├── js/
│   ├── data.js         # Product data array
│   └── app.js          # All JavaScript logic
└── images/             # Product images
```

## Tech Stack

- HTML5
- CSS3 (Flexbox, Grid, custom properties)
- JavaScript (ES6)
- anime.js (animations)
- Google Fonts (Inter)

## How to Run

1. Clone or download the repository
2. Open `index.html` in any modern browser
3. No build step or server required

## Deployment

Hosted via GitHub Pages. To deploy your own:
1. Push the project to a GitHub repository
2. Go to Settings → Pages
3. Set source to the main branch
4. Your site will be live at `https://yourusername.github.io/repository-name`

## License

This project was built as part of a full stack web development course assignment.
