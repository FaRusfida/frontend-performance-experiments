import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';

// Lazy load the page components (they will be loaded only when needed)
const Home    = lazy(() => import('./Home'));
const About   = lazy(() => import('./About'));
const Contact = lazy(() => import('./Contact'));

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">

        {/* Beautiful Navigation Bar */}
        <header className="navbar">
          <h2 className="logo">College Hub</h2>
          <nav>
            <ul>
              <li><Link to="/" className="nav-link">Home</Link></li>
              <li><Link to="/about" className="nav-link">About</Link></li>
              <li><Link to="/contact" className="nav-link">Contact</Link></li>
            </ul>
          </nav>
        </header>

        {/* Main content area with Suspense for lazy loading */}
        <main className="main-content">
          <Suspense fallback={
            <div className="loading">
              <p>Loading page...</p>
            </div>
          }>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              
              {/* Catch-all route for 404 */}
              <Route path="*" element={
                <div className="page-content">
                  <h1>404 - Page Not Found 😔</h1>
                  <p>The page you're looking for doesn't exist.</p>
                </div>
              } />
            </Routes>
          </Suspense>
        </main>

        <footer className="footer">
          <p>© 2026 College Hub - Lab Experiment 2 (Route-Based Lazy Loading)</p>
        </footer>

      </div>
    </BrowserRouter>
  );
}

export default App;