# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Tasker Prototype (Role-based tasks using localStorage) ✅

Features:

- **Admin**: create users and tasks, drag-and-drop tasks to assign/reassign users
- **User**: view only assigned tasks and mark tasks as **Completed**
- **Storage**: All data persisted to `localStorage` (keys: `tasker_users`, `tasker_tasks`)

How to try it:

1. Start the dev server from the `loginpage` folder:

```powershell
cd loginpage
npm install
npm run dev
```

2. Open http://localhost:5173 in your browser (Vite default) and use the Login page.

Notes:
 - The app seeds initial data (one admin and two users) on first run.
 - Admin cannot assign tasks to the Admin account (dragging to admin shows an alert).
