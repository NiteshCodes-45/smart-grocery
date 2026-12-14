# Smart Grocery

Smart Grocery is a responsive landing website for a grocery planning and spending tracker app. This repository contains the Vite + React website with SEO metadata, social preview support, and public crawl controls.

---

## Features

- Engaging landing page for the Smart Grocery experience
- SEO metadata, Open Graph, and Twitter Card support
- `robots.txt` and `sitemap.xml` included for crawl indexing
- Responsive mobile-first layout
- React + Vite frontend with React Router navigation

---

## Live site

👉 [Visit Website](https://smartgrocery.niteshchaughule.dev/)

---

## Download

- Android: [Get it on Google Play](https://play.google.com/store/apps/details?id=com.neets.smartgrocery)

---

## Google Play download range

The landing page reads the manually maintained public download range from the
`publicProductMetrics/smart-grocery` Firestore document in the Smart Grocery
Firebase project. Configure the six `VITE_FIREBASE_*` values from
`.env.example` in the local environment and the Smart Grocery Vercel project.

The NitCrafted `/admin` page updates the `installRange` field. Configure those
same Firebase values in the NitCrafted Vercel project and merge the Firestore
security rule for this document from the NitCrafted website README into the
existing rules. The range is hidden until a valid value is saved.

## Tech Stack

- React 19 + Vite
- React Router DOM
- Emotion + MUI icons
- React Icons
- Static SEO metadata and social preview support

---

## SEO

- `public/robots.txt` controls crawler access
- `public/sitemap.xml` lists the main site pages
- `public/logo-48.png` is used as the social preview image
- Canonical URL is configured at `https://smartgrocery.niteshchaughule.dev/`

---

## Privacy

We respect user privacy and do not sell personal data.

👉 [Privacy Policy](https://smartgrocery.niteshchaughule.dev/privacy)

---

## License

This project is licensed under the MIT License.  
See the [LICENSE](LICENSE) file for details.

---

## Author

Built by [Nitesh Chaughule](https://github.com/NiteshCodes-45)
