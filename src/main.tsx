import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.css';
import App from './App.tsx';
import { grainDataURI } from './content';

// Set grain pattern CSS variable
document.documentElement.style.setProperty('--grain-pattern', `url("${grainDataURI}")`);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
