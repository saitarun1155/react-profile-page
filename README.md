# Sai Tarun (Developer)

A responsive developer portfolio built with React, Vite, Material UI, and Redux Toolkit. It presents professional experience, internship, technical skills, achievements, certifications, and education in a responsive two-column layout. On desktop, the profile/navigation panel stays on the left while the resume sections scroll; on smaller screens, the layout stacks vertically.

## Tech stack

- React 19 and Vite
- Material UI and MUI Icons, with Emotion styling
- Redux Toolkit and React Redux
- Responsive layout with CSS and MUI system styles

## Getting started

### Requirements

- Node.js 20.19+ or 22.12+ (required by Vite 8)
- npm

### Install and run

```sh
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Available scripts

| Command           | Description                                           |
| ----------------- | ----------------------------------------------------- |
| `npm run dev`     | Start the Vite development server.                    |
| `npm run build`   | Create the production build in `dist/`.               |
| `npm run preview` | Serve the production build locally for a final check. |

## Project structure

```text
src/
├── App.jsx                      # Responsive page layout
├── main.jsx                     # React, Redux, and MUI providers
├── profile.js                   # Portfolio content and profile data
├── theme.js                     # MUI theme and global styles
├── components/
│   ├── PortfolioHeader.jsx      # Profile panel and section navigation
│   └── sections/                # Resume sections and shared components
└── store/                       # Redux Toolkit state and reducer
```

## Updating portfolio content

Edit `src/profile.js` to change the profile, contact details, summary, work experience, internship, skills, achievements, certifications, or education. The React components read this data from the Redux store.

The browser-tab title is set to **Sai Tarun (Developer)** in both `index.html` and `src/App.jsx`. The custom SVG tab icon is at `public/favicon.svg`.

## Production build

```sh
npm run build
npm run preview
```

Vite writes the deployable static site to `dist/`.

## Deployment

Deploy the contents of `dist/` to any static host that supports single-page applications, such as GitHub Pages, Netlify, or Vercel. For GitHub Pages, configure the repository to deploy with GitHub Actions and ensure the Vite `base` option in `vite.config.js` matches the repository path when deploying to a project site.
