import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { VideoManagerProvider } from './context/VideoManagerContext.jsx';
import { SmoothScrollProvider } from './context/SmoothScrollContext.jsx';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <SmoothScrollProvider>
          <VideoManagerProvider>
            <App />
          </VideoManagerProvider>
        </SmoothScrollProvider>
      </MotionConfig>
    </BrowserRouter>
  </StrictMode>
);
