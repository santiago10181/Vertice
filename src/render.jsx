import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { App } from './App.jsx';
import { metadata, publicPaths } from './config/pages.js';

export const paths = [...publicPaths, '/404'];
export function render(path) {
  const app = <StrictMode><StaticRouter location={path}><App /></StaticRouter></StrictMode>;
  return { html: renderToString(app), ...metadata(path) };
}
