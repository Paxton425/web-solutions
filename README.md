# Web Solutions

A responsive web development services website built with React, TypeScript and Vite.

**Live website:** https://web-solutions-hxxfgg.v2.appdeploy.ai/

## Features

- Responsive landing page and mobile navigation
- Service descriptions for business websites, web applications, e-commerce, and maintenance
- Illustrative concept portfolio (not client case studies)
- Project process and FAQ sections
- Project enquiry form with client-side validation and clipboard-based brief preparation

## Tech stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Lucide React

## Getting started

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
npm run preview
```

## Enquiry form note

The current form validates the required fields and copies the project brief to the visitor's clipboard. It does not submit enquiries to a server or store personal information. Connect a backend or form service before relying on it for live customer enquiries.

## Project structure

- `src/App.tsx` — page sections and interactions
- `src/index.css` — responsive styling and visual design
- `src/main.tsx` — React entry point
- `tests/tests.json` — project interaction test scenarios
