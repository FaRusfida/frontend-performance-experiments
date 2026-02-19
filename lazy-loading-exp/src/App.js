// src/App.js
import './App.css';
import { lazy, Suspense } from 'react';

// Lazy import
const Dashboard = lazy(() => import('./Component/dashboard.jsx'));

function App() {
  return (
    <Suspense fallback={<h3>Loading...</h3>}>
      <Dashboard />
    </Suspense>
  );
}

export default App;