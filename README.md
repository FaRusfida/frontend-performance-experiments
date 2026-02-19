# EXPERIMENT 1
## LAZY LOADING EXP
# React Lazy Loading Dashboard Demo

A simple **Single Page Application (SPA)** built with React to demonstrate **component-level lazy loading** using `React.lazy()` and `<Suspense>`. This project is created as part of **Optimize Frontend Performance Using Lazy Loading** — Experiment-1.

The application displays a personal **Dashboard** (showing Skills, Languages, and Certifications) that is **lazy-loaded** — meaning its code is **not included in the initial bundle** and is fetched only when needed. This reduces the initial page load time and bundle size — a key performance optimization technique.

## Features Demonstrated

- **Code Splitting** via `React.lazy()`
- **Dynamic component loading** with dynamic `import()`
- **Fallback UI** during loading using `<Suspense>`
- **Performance optimization** for Single Page Applications
- **Observable network behavior** (separate chunk loading in browser DevTools)

## Project Structure

```
lazy-loading-dashboard/
├── public/                  # Static files (index.html, favicon, etc.)
├── src/
│   ├── Component/
│   │   └── dashboard.jsx    # The main Dashboard component (lazy-loaded)
│   ├── App.js               # Entry point — implements lazy loading + Suspense
│   ├── App.css              # Basic global styles
│   ├── index.js             # ReactDOM render
│   └── ...                  # Other default CRA files
├── package.json
└── README.md                # ← You are here!
```

## Technologies Used

- **React** (v18+)
- **Create React App** (CRA) for quick setup
- **React.lazy()** + **Suspense** (built-in React features since v16.6)
- **JavaScript (ES6+)**
- **CSS** (plain, no frameworks)

## Installation & Setup

### Prerequisites

- Node.js ≥ 14 (preferably latest LTS)
- npm or yarn
- VS Code (or any code editor)

### Steps

1. **Clone or Download** the project (or continue from your existing folder)

2. **Navigate to project directory**

   ```bash
   cd lazy-loading-dashboard
   ```

3. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

4. **Start the development server**

   ```bash
   npm start
   # or
   yarn start
   ```

   → Opens http://localhost:3000 in your browser

## How to Observe Lazy Loading in Action

1. Open the app in your browser (`http://localhost:3000`).
2. Open **DevTools** (F12 or right-click → Inspect).
3. Go to the **Network** tab → Filter by **JS**.
4. **Refresh the page** (F5).
5. Watch the network requests:
   - Main bundle (`main.chunk.js`) loads first → small and fast
   - Then a separate **chunk** for the Dashboard loads (e.g. `2.chunk.js` or `dashboard.chunk.js`)
6. Switch throttling to **Slow 3G** (in Network tab) → refresh again
   - You will clearly see the **"Loading..."** fallback message before the Dashboard appears

This proves the component is **not bundled initially** → perfect demonstration of code-splitting and lazy loading!

## Screeshots

![alt text](image.png)

![alt text](image-1.png)


### dashboard.jsx (Content)

Contains your personal dashboard with sections:
- Skills
- Languages
- Certifications & Courses

(Full content matches the provided lab dashboard screenshot.)

## Experiment Objectives Achieved

- Created a React application
- Created multiple components (App + Dashboard)
- Imported Dashboard using `React.lazy()`
- Wrapped lazy component inside `<Suspense>`
- Observed loading behavior (chunk loading + fallback UI)

## Build for Production

To see optimized production bundles with code splitting:

```bash
npm run build
```

Check the `build/static/js` folder → you'll see multiple chunk files.

## Best Practices Shown

- Lazy load **non-critical** components
- Always provide meaningful **fallback** UI
- Use **Suspense** boundary correctly
- Monitor performance with DevTools Network tab

----------------------------------------------------------------------------------------------------------------------------

# EXPERIMENT 2
# Router lazy loading
# Route-Based Lazy Loading in Single Page Application (SPA)

## Aim
To implement **route-based lazy loading** using `React.lazy()` and `Suspense` to improve performance in a React Single Page Application by reducing initial bundle size and loading route components only when needed.

## Objectives
- Understand code-splitting and lazy loading concepts
- Use `React.lazy()` to dynamically import components
- Wrap routes in `Suspense` with a fallback UI
- Observe network requests and bundle splitting in browser DevTools
- Compare initial load time before and after lazy loading

## Theory
In a typical SPA, all route components are bundled into one large JavaScript file → slow initial load.  

**Route-based lazy loading** solves this by:
- Splitting code into smaller chunks (code-splitting)
- Loading a route's component **only when the user navigates to that route**
- Using `React.lazy()` + dynamic `import()` for async loading
- Using `<Suspense>` to show a fallback (e.g. "Loading...") during fetch

**Tools / APIs used**:
- `React.lazy(() => import('./Component'))`
- `React.Suspense` with `fallback` prop
- `react-router-dom` for routing

## Software Requirements
- Node.js (v16+ recommended)
- npm / yarn
- Modern browser (Chrome / Firefox / Edge)
- VS Code (or any editor)

## Folder Structure
```
exp-2/
├── node_modules/
├── public/
│   └── index.html
├── src/
│   ├── App.js               ← Main file with lazy + Suspense
│   ├── App.css              ← Styles (navbar, cards, loading state)
│   ├── index.js             ← Entry point
│   ├── index.css            ← Global styles
│   ├── Home.js
│   ├── About.js
│   ├── Contact.js
├── package.json
└── README.md                ← This file
```

## How to Run
1. Navigate to the experiment folder:
   ```bash
   cd exp-2
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
   → Opens http://localhost:3000

## Screenshots

![alt text](image-2.png)

![alt text](image-3.png)

![alt text](image-4.png)

![alt text](image-5.png)

![alt text](image-6.png)

> **Tip**: To take your own screenshots:
> - Use Chrome DevTools (F12) → Network tab
> - Throttle to "Slow 3G" to clearly see lazy chunks & fallback
> - Capture full window or specific areas

## Key Learnings / Observations
- Initial bundle size is smaller (only Home + router code loads first)
- Navigation feels faster after first load (caching helps too)
- Good user experience requires nice fallback UI (spinner > plain text)
- Works perfectly with React Router v6
- Production build (`npm run build`) creates real separate chunk files

## How to Build for Production (Demo Bundle Splitting)
```bash
npm run build
```
→ See `build/static/js/` folder → multiple chunk files created automatically

## License

MIT License — feel free to use for learning, labs, or portfolios.

