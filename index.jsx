import React from 'react';
import ReactDOM from 'react-dom/client';
// 1. Importa BrowserRouter
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 2. Envuelve tu componente App aquí */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);