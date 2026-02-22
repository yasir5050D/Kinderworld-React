import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import './public.css'; // Public logic only
import "./app.css";

const container = document.getElementById('root');
const root = createRoot(container);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
