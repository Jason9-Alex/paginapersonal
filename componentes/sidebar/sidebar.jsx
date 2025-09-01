// 1. Importa el componente Link al inicio del archivo
import React from 'react';
import { Link } from 'react-router-dom';
import './sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      {/* ... tu código del logo ... */}

      <nav className="sidebar-nav">
        <ul>
          {/* 2. Reemplaza cada <a> por <Link> */}
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/acerca-de">Acerca de</Link></li> {/* Asegúrate de crear esta ruta y página */}
          <li><Link to="/portafolio">Portafolio</Link></li>
          <li><Link to="/lo-nuevo">Lo nuevo</Link></li> {/* Asegúrate de crear esta ruta y página */}
          <li><Link to="/contacto">Contáctame</Link></li>
        </ul>
      </nav>

      {/* ... tu código de copyright ... */}
    </aside>
  );
};

export default Sidebar;