import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// I vecchi link usavano l'hash (/#/demo/restaurant): li convertiamo nei nuovi indirizzi
if (window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', '/' + window.location.hash.slice(1).replace(/^\/+/, ''));
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
