import React, { useEffect, Suspense, lazy } from 'react';
import { createBrowserRouter, RouterProvider, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import Lenis from 'lenis';

// Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CommandPalette from './components/command-palette/CommandPalette';

// Pages
import Home from './pages/Home';

// Tool Pages
import ColorPaletteGenerator from './pages/tools/ColorPaletteGenerator';
import ColorEncoder from './pages/tools/ColorEncoder';
import JWTDecoder from './pages/tools/JWTDecoder';
import CodeDiff from './pages/tools/CodeDiff';
import EncryptionTool from './pages/tools/EncryptionTool';
import ImageToSVG from './pages/tools/ImageToSVG';
import MarkdownToPDF from './pages/tools/MarkdownToPDF';
import LoremIpsum from './pages/tools/LoremIpsum';
import SecretStorage from './pages/tools/SecretStorage';
import FontPreview from './pages/tools/FontPreview';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const RootLayout = () => {
  const location = useLocation();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary selection:bg-purple-bright selection:text-white">
      <ScrollToTop />
      <Navbar />
      <CommandPalette />
      <Toaster position="bottom-right" toastOptions={{
        style: {
          background: '#111116',
          color: '#fff',
          border: '1px solid rgba(255,255,255,0.1)',
        }
      }} />
      
      <main>
        <Suspense fallback={<div className="h-screen flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-purple-bright border-t-transparent rounded-full animate-spin"></div>
            <p className="text-text-secondary font-medium animate-pulse">Loading tool...</p>
          </div>
        </div>}>
          <Outlet />
        </Suspense>
      </main>
      
      <Footer />
    </div>
  );
};

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      { path: 'tools/color-palette', element: <ColorPaletteGenerator /> },
      { path: 'tools/color-encoder', element: <ColorEncoder /> },
      { path: 'tools/jwt-decoder', element: <JWTDecoder /> },
      { path: 'tools/code-diff', element: <CodeDiff /> },
      { path: 'tools/encryption', element: <EncryptionTool /> },
      { path: 'tools/image-to-svg', element: <ImageToSVG /> },
      { path: 'tools/markdown-pdf', element: <MarkdownToPDF /> },
      { path: 'tools/lorem-ipsum', element: <LoremIpsum /> },
      { path: 'tools/secret-storage', element: <SecretStorage /> },
      { path: 'tools/font-preview', element: <FontPreview /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
