import React from 'react';
import './header.css';

const Header = () => {
  return (
    <header className="main-header">
      <div className="logo">Tu nombre o logo</div>
      <nav>
        <ul>
          <li><a href="#inicio">Inicio</a></li>
          <li><a href="#proyectos">Proyectos</a></li>
          <li><a href="#contacto">Contacto</a></li>
          <li><a href="#intereses">Intereses</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;