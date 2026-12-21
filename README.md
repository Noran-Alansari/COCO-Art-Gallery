# COCO Art Gallery

An interactive web gallery prototype built for the **HCI 2011 (Phase 3)** course project, featuring multi-page navigation, layout theming (`ThemeShell`, `NavBar`), and adaptive UX support.

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS
- **Routing:** `react-router-dom`
- **Backend / Database:** Supabase (PostgreSQL) — schema/SQL notes included in the repository

## Project Structure
- `src/pages/`: `Splash.jsx`, `Login.jsx`, `Home.jsx`, `ArtistProfile.jsx`, `UserProfile.jsx`
- `src/components/layout/`: `NavBar.jsx`, `ThemeShell.jsx`
- `src/`: `App.jsx`, `App.css`, `main.jsx`, `index.css`
- Root config & docs: `package.json`, `package-lock.json`, `vite.config.js`, `tailwind.config.js`, `index.html`, `تصميم فيز3.sql`

## Getting Started
1. Install dependencies:
   ```bash
   npm install
    ```
   2. Start the development server:
   npm run dev

   ## Links & Documentation
- **GitHub Repository: https://github.com/Noran-Alansari/COCO-Art-Gallery

- **Live Deployment (Netlify): https://bright-beignet-7ab725.netlify.app

- **UI/UX Prototype (Figma): https://www.figma.com/proto/uWiXVwpMtcYB1WWJ3C5rT3/lab0?node-id=9-3&p=f&t=mUvbDtjdkuBBEEPa-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=9%3A3

## Notes
- node_modules and local environment files (.env) are excluded from version control.
- Database architecture in the implementation uses Supabase (PostgreSQL); any legacy Firebase mentions in course templates are noted as discrepancies in the Phase 3 report.
