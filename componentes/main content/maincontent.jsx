import React from 'react';
import './MainContent.css';

const MainContent = () => {
  return (
    <main className="main-content">
      <section className="hero">
        {/* Aquí irá tu foto de perfil, tu nombre y una descripción */}
        <h2>¡Bienvenido!</h2>
        <p>Este es el contenido principal de tu portafolio.</p>
      </section>
      
      {/* Estas serán las secciones que crearemos más adelante */}
      <section className="about-me">
        <h3>Acerca de</h3>
        <p>Información sobre ti.</p>
      </section>

      <section className="portfolio">
        <h3>Portafolio</h3>
        <p>Aquí irán tus proyectos.</p>
      </section>
    </main>
  );
};

export default MainContent;