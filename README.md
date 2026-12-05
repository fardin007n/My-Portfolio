# Portfolio Website

A responsive personal portfolio built with React and Vite. It presents professional experience, technical skills, selected work, and ways for visitors to get in touch through a polished single-page interface.

> This repository is designed as a portfolio codebase. Personal contact details, production credentials, private documents, and service secrets are intentionally not reproduced in this README.

## Highlights

- Responsive, accessible single-page portfolio layout
- Dedicated sections for introduction, skills, projects, experience, and contact
- Resume link with PDF upload support through Cloudinary
- Image uploads for profile and project content
- Client-side content management panel for updating portfolio data
- Contact form integration using FormSubmit
- Modern visual styling with animated hero effects and Lucide icons

## Tech Stack

| Area | Tools |
| --- | --- |
| Frontend | React 18, JavaScript (ES Modules) |
| Build tool | Vite 5 |
| Icons | Lucide React |
| Media storage | Cloudinary |
| Contact form | FormSubmit |
| Styling | CSS with component-level styles |

## Project Structure

```text
My-Portfolio/
|-- client/
|   |-- public/images/             # Public site assets
|   |-- src/
|   |   |-- components/            # Portfolio sections and admin UI
|   |   |-- App.jsx                # Application data and page composition
|   |   |-- index.css              # Global styles and responsive rules
|   |   `-- main.jsx               # React entry point
|   |-- package.json
|   `-- vite.config.js
|-- .gitignore
`-- README.md
```

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm 9 or later

### Installation

```bash
git clone <your-repository-url>
cd My-Portfolio/client
npm ci
```

### Run locally

```bash
npm run dev
```

Vite starts the development server at the local URL shown in your terminal (the project is configured to prefer port `3000`).

### Production build

```bash
npm run build
npm run preview
```

The optimized production files are generated in `client/dist/`.

## Content Management

The portfolio includes a client-side admin interface to edit page content, upload media, and update the resume URL.

### Important behavior

- Edited content is stored in the browser's `localStorage`.
- Changes are local to that browser and device; they are not a replacement for a database or CMS.
- Clearing browser data removes locally saved edits.
- Cloudinary uploads remain in the configured Cloudinary account, while the resulting URL is saved locally after selecting **Save All Changes**.

For a production multi-device admin workflow, add a backend with authenticated users and a persistent database.

## Cloudinary Resume Setup

Resume PDFs are uploaded as Cloudinary image assets so they can be opened in browsers.

1. Create an unsigned upload preset in your Cloudinary product environment.
2. Configure the client with the intended cloud name and upload preset. Do not commit API secrets to the frontend.
3. In Cloudinary **Settings > Security**, enable **Allow delivery of PDF and ZIP files**.
4. Upload a PDF from the admin panel and save the changes.

Cloudinary blocks PDF delivery by default on many free product environments. If this security option is disabled, the browser can show "Failed to load PDF document" even when the file upload succeeds.

## Privacy and Security Notes

- Never commit API secrets, access tokens, private resume files, or database credentials. Keep them in environment variables or your hosting provider's secret manager.
- An unsigned Cloudinary upload preset is public by design. Restrict it by file type, size, and destination folder in the Cloudinary console, and rotate it if it is abused.
- The current admin gate runs entirely in the browser and must be treated as a UI convenience, not real authentication. Client-side credentials can be inspected by visitors.
- The contact form submits visitor-provided name, email, and message to FormSubmit. Publish an appropriate privacy notice before collecting data in production, and avoid collecting unnecessary personal data.
- Do not add private contact information to issues, pull requests, screenshots, or public repository documentation unless you deliberately want it published.

## Deployment

This is a static Vite application and can be deployed to services such as Vercel, Netlify, GitHub Pages, or Cloudflare Pages.

Use the following deployment settings:

| Setting | Value |
| --- | --- |
| Root directory | `client` |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Publish directory | `dist` |

After deployment, test the contact form, external project links, Cloudinary image uploads, and the resume link from an incognito browser window.

## Quality Checks

Run the production build before opening a pull request or deploying:

```bash
cd client
npm run build
```

## Contributing

Contributions are welcome. Please keep changes focused, test the production build, and make sure no credentials, personal documents, or generated dependency folders are included in commits.

## License

All rights reserved. This project and its content may not be reused, redistributed, or used commercially without prior written permission from the author.
