# TITAN AI React Pilot

This folder is an isolated learning and testing version of the TITAN AI home experience. It does not replace or change the existing live application.

## What this pilot demonstrates

- React components for the page layout
- TypeScript for safer code
- Search across sample video cards
- Category filtering
- Responsive dark interface

The video cards and AI Studio message are sample previews. They are not connected to the production database, real video playback, or AI services.

## Run on a computer

Install Node.js 22 or newer, then run:

```bash
npm install
npm run dev
```

To check the production build:

```bash
npm run build
npm run preview
```

## Android note

A phone can view and edit this repository on GitHub, but running the full Vite development environment directly on Android is not required for this project. The GitHub Actions workflow checks the pilot build automatically whenever files in this folder change.

## Safety boundary

Do not connect this pilot to production Firebase credentials or production user data until its architecture and security have been reviewed.
