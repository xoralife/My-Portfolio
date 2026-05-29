import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import BackgroundCanvas from './components/BackgroundCanvas';
import Cursor from './components/Cursor';

// Lazy load pages for better Initial Page Load performance
const Landing = lazy(() => import('./pages/Landing'));
const Admin = lazy(() => import('./pages/Admin/Admin'));
// const Feedback = lazy(() => import('./pages/Feedback'));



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
              <Route path="/" element={<Landing />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/feedback" element={<Navigate to="/" replace />} />

            </Routes>
          </main>
        </Suspense>
      </div>
    </Router>
  );
};

export default App;
