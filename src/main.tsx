import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import './index.css';
import App from './App.tsx';
import Admin from './pages/Admin.tsx';
import { PortfolioContentProvider } from './context/PortfolioContentContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PortfolioContentProvider>
      <Toaster
        position="top-right"
        richColors
        toastOptions={{
          style: {
            background: '#FFFFFF',
            border: '1px solid #E5DCD0',
            borderRadius: '8px',
            color: '#191614',
          },
        }}
      />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/livre-blanc" element={<App scrollToLivreBlanc={true} />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </BrowserRouter>
    </PortfolioContentProvider>
  </StrictMode>
);
