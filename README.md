# Fardin Ahmad | Portfolio

<p align="center">
  A modern, responsive developer portfolio built to showcase my work, technical skills, experience, and ways to connect.
</p>

<p align="center">
  <a href="https://my-portfolio-tau-lyart-26.vercel.app/"><strong>View Live Portfolio</strong></a>
  &nbsp;|&nbsp;
  <a href="https://github.com/fardin007n/My-Portfolio"><strong>Source Code</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white" alt="React 18" />
  <img src="https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white" alt="Vite 5" />
  <img src="https://img.shields.io/badge/Deployment-Vercel-000000?logo=vercel&logoColor=white" alt="Deployed on Vercel" />
</p>

## Live Demo

**[https://my-portfolio-tau-lyart-26.vercel.app/](https://my-portfolio-tau-lyart-26.vercel.app/)**

## About the Project

This portfolio is a single-page web application focused on a clean visual identity, smooth navigation, responsive layouts, and easy content updates. It gives visitors a clear view of my professional profile, selected projects, technical stack, and contact options.

## Features

- Responsive design for mobile, tablet, and desktop screens
- Interactive hero section with professional introduction and social links
- Skills, projects, and experience sections
- Resume viewer with Cloudinary-powered PDF uploads
- Contact form for visitor messages
- Client-side admin panel for managing portfolio content
- Cloudinary image upload support for profile and project media

## Built With

| Technology | Purpose |
| --- | --- |
| React | Component-based user interface |
| Vite | Development server and production build tooling |
| JavaScript | Application logic |
| CSS | Responsive styling and visual design |
| Lucide React | Interface icons |
| Cloudinary | Image and resume media delivery |
| FormSubmit | Contact form handling |
| Vercel | Production deployment |

## Local Setup

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
git clone https://github.com/fardin007n/My-Portfolio.git
cd My-Portfolio/client
npm install
```

### Start the development server

```bash
npm run dev
```

### Create a production build

```bash
npm run build
```

The production output is generated inside `client/dist`.

## Project Structure

```text
My-Portfolio/
|-- client/
|   |-- public/                 # Static assets
|   |-- src/
|   |   |-- components/         # Reusable UI sections
|   |   |-- App.jsx             # Application composition and portfolio data
|   |   |-- index.css           # Global styles
|   |   `-- main.jsx            # Application entry point
|   |-- package.json
|   `-- vite.config.js
`-- README.md
```

## Content Management Note

The admin panel is intended for managing content in the current browser session. Portfolio edits are saved in browser `localStorage`, so they are specific to that browser and device. A backend and database would be required for persistent, multi-device content management.

## Deployment

The app is deployed on Vercel. For a new deployment, use these settings:

| Setting | Value |
| --- | --- |
| Root Directory | `client` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

## Security and Privacy

- API secrets, tokens, and private documents should never be committed to the repository.
- Cloudinary upload presets should be restricted in the Cloudinary dashboard by allowed file formats, file size, and upload folder.
- The client-side admin screen is a convenience feature, not server-side authentication. Use a backend-based auth system before treating it as protected production administration.

## License

All rights reserved. The source code, design, and portfolio content may not be reused, redistributed, or used commercially without prior written permission from the author.
