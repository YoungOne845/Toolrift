# Toolrift

Toolrift is a production-ready multi-tool web application built with **React 18**, **Vite**, **React Router DOM v6**, and plain CSS. It uses a dark glassmorphism design system and runs fully in the browser with no backend and no database.

## Included tools

- Email Signature Generator
- Aspect Ratio Calculator
- Cron Expression Explainer
- Privacy Policy / Terms Generator
- Timezone Meeting Planner
- Text Diff Checker
- Loan / Mortgage Calculator
- Favicon Generator
- Glassmorphism UI Generator
- CV / Resume Builder

## How to run locally

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in your terminal, usually:

```txt
http://localhost:5173
```

## Production build

```bash
npm run build
npm run preview
```

## How to add a new tool

Toolrift is structured so a new tool only needs two steps:

1. Create a new component file in `src/tools/`, for example:

```txt
src/tools/MyNewTool.jsx
```

2. Add one entry to `src/config/tools.js`:

```js
{
  id: 'my-new-tool',
  name: 'My New Tool',
  description: 'What this tool does.',
  icon: '🧰',
  category: 'Developer',
  component: lazy(() => import('../tools/MyNewTool'))
}
```

The homepage grid and `/tool/:id` route will automatically pick it up.

## Deployment to Vercel

1. Push the project to GitHub.
2. Open Vercel and import the repository.
3. Use these settings:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy.

## Notes

- Recharts powers the loan calculator chart.
- JSZip powers the favicon zip export.
- The resume builder uses `localStorage` to preserve progress.
- Each tool is loaded with `React.lazy()` and rendered inside an `ErrorBoundary`.
