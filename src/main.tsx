import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './a3/a3.css';

// A reload is a fresh visit: forget which page was behind a popup, so the first render
// matches the pre-rendered HTML.
if (history.state?.usr) history.replaceState({ ...history.state, usr: null }, '');

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Production pages are pre-rendered at build time (scripts/prerender.mjs): hydrate them.
// In dev the root is empty, so render from scratch.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
