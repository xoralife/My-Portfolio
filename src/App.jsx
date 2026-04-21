import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import BackgroundCanvas from './components/BackgroundCanvas';
import Cursor from './components/Cursor';

// Lazy load pages for better Initial Page Load performance
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Projects = lazy(() => import('./pages/Projects'));
const Experience = lazy(() => import('./pages/Experience'));
const Contact = lazy(() => import('./pages/Contact'));

const App = () => {
  return (
    <Router>
      <div className="relative z-0 min-h-screen cursor-none">
        {/* Persistent High-Performance 3D Layer */}
        <div className="fixed inset-0 z-[-1] pointer-events-none">
          <BackgroundCanvas />
        </div>
        
        <Navbar />
        <Cursor />
        
        <Suspense fallback={<div className="flex h-screen items-center justify-center">Loading...</div>}>
          <main className="max-w-7xl mx-auto px-6 py-20">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
        </Suspense>
      </div>
    </Router>
  );
};

export default App;
