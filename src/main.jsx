import { BrowserRouter } from 'react-router';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App.jsx';
import './styles/main.css';
import './styles/shell.css';
import './styles/landing.css';
import './styles/motion.css';
import './styles/hero.css';
import './styles/editorial.css';

const container = document.getElementById('app');
if (!container) throw new Error('No se encontró #app en index.html');

const app = <StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>;
const params = new URLSearchParams(window.location.search);
const path = window.location.pathname;
const filtered = (path === '/noticias' && params.has('categoria')) ||
  (path === '/servicios' && params.has('servicio'));

// A filtered catalog or a development request has no matching static snapshot.
if (container.dataset.page === path && !filtered) hydrateRoot(container, app);
else createRoot(container).render(app);
