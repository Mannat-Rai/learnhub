# LearnHub

LearnHub is a simple front-end only online learning platform built as a
college assignment project. It was made using React, React Router DOM and
CSS Modules, without any backend or external API.

## Features

- Home, Courses, Contact and About pages
- Reusable components (cards, navbar, footer, FAQ accordion etc.)
- Course listing, pricing plans and student testimonials
- Contact form with plain JavaScript validation and a success message
- Responsive layout for desktop, tablet and mobile screens

## Tech Stack

- React (Functional Components)
- React Router DOM
- useState / useEffect
- CSS Modules
- Vite (build tool)

No backend, database, authentication or external APIs are used in this
project. All data (courses, testimonials, FAQs, team members) is stored
locally inside the `src/data` folder as plain JavaScript arrays.

## Project Structure

```
src/
  assets/          images used across the site
  components/      reusable UI components
  pages/           Home, Courses, Contact, About
  data/            static data used by the pages
  styles/          global styles and CSS variables
  App.jsx
  main.jsx
```

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```
2. Run the development server:
   ```
   npm run dev
   ```
3. Open the URL shown in the terminal (usually http://localhost:5173).

## Available Routes

| Route      | Page     |
|------------|----------|
| /          | Home     |
| /courses   | Courses  |
| /contact   | Contact  |
| /about     | About    |

## Notes

- Form validation is done purely with JavaScript (no libraries).
- The FAQ section uses an accordion built with useState.
- The navbar highlights the active page link.
