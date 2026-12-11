import React from 'react';
import ReactDOM from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './styles/index.css';

// The site works offline through a service worker. Register it so that a new
// deployment reloads the page as soon as it takes over, instead of leaving
// returning visitors on the cached copy until their next visit. Also check for
// a new version every hour for tabs that stay open.
registerSW({
  immediate: true,
  onRegisteredSW(_url, registration) {
    if (registration) setInterval(() => void registration.update(), 60 * 60 * 1000);
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
