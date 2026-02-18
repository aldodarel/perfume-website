# Men Parfume — Landing Page (Vite + React)

Simple landing page (Vite + React, JavaScript) built to the specification in `requirement.md`.

Features
- Sections: Hero, Why, Product List (Contentful), CTA, Social Proof, Footer
- Product data consumed using the official `contentful` library
- CTA buttons open WhatsApp prefilled message to **087778086123**
- Flat design, brown color palette, Font Awesome icons

Setup & run

1. Install
   npm install

2. Run development server
   npm run dev

3. Build for production
   npm run build

Notes
- Contentful credentials are provided in `.env` (Vite env vars `VITE_CONTENTFUL_SPACE_ID` and `VITE_CONTENTFUL_ACCESS_TOKEN`).
- ProductList only reads fields: `name`, `description`, `price`, `category`, `image`, `featured`.

Contacts
- WhatsApp: 0877-7808-6123
