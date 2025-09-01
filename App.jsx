import React from 'react';
// 1. Importa los componentes de React Router y tus nuevas páginas
import { Routes, Route } from 'react-router-dom';
import Sidebar from './componentes/sidebar/sidebar.jsx';
import Header from './componentes/header/header.jsx'; // O tu componente principal de inicio
import Portafolio from './componentes/pages/Portafolio.jsx';
import Contacto from './componentes/pages/Contacto.jsx';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content"> {/* Un contenedor para el contenido que cambia */}
        {/* 2. Define aquí tus rutas */}
        <Routes>
          <Route path="/" element={<Header />} /> {/* La página de inicio */}
          <Route path="/portafolio" element={<Portafolio />} />
          <Route path="/contacto" element={<Contacto />} />
          {/* Agrega más rutas para "Acerca de", etc. */}
        </Routes>
      </main>
    </div>
  );
}

export default App;