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

This project is already configured to deploy to **GitHub Pages** using GitHub Actions, so no Azure account or server is needed. The repository is connected to `saitarun1155/react-profile-page`, and the workflow publishes the site whenever changes are pushed to `main`.

### One-time GitHub Pages setup

1. Open the repository on GitHub: [github.com/saitarun1155/react-profile-page](https://github.com/saitarun1155/react-profile-page).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions** as the source.
4. Push or merge a commit to the `main` branch. The workflow in `.github/workflows/deploy.yml` installs dependencies, builds the app, and publishes `dist/`.
5. Check the repository’s **Actions** tab. When **Deploy to GitHub Pages** finishes successfully, open **Settings → Pages** to find the published URL. For this repository, it should be `https://saitarun1155.github.io/react-profile-page/`.

You can also start a deployment manually from **Actions → Deploy to GitHub Pages → Run workflow**. GitHub Pages is free for public repositories. The Vite base path is configured as `./` in `vite.config.js` for project-site assets.
