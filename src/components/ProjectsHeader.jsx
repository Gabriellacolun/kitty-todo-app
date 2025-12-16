import React from 'react';
import './ProjectsHeader.css';

export default function ProjectsHeader() {
  // Configuración de colores (Tu paleta Strawberry Milk)
  const colors = {
    bowDark: "#411528",     
    bowLight: "#6e2c40",    
  };

  return (
    <header className="full-width-header-container">
      
      {/* 1. EL MOÑO FLOTANTE (Centrado) */}
      <div className="floating-bow">
        <svg width="60" height="50" viewBox="0 0 30 25" shapeRendering="crispEdges">
            <g fill={colors.bowDark}>
              <rect x="12" y="8" width="6" height="6" /><rect x="2" y="6" width="10" height="6" /> 
              <rect x="18" y="6" width="10" height="6" /><rect x="6" y="12" width="4" height="8" /> 
              <rect x="20" y="12" width="4" height="8" /> 
            </g>
            <g fill={colors.bowLight}>
              <rect x="13" y="9" width="4" height="4" /><rect x="3" y="7" width="8" height="4" /> 
              <rect x="19" y="7" width="8" height="4" /> 
              <rect x="7" y="12" width="2" height="6" /><rect x="21" y="12" width="2" height="6" />
              <rect x="7" y="18" width="1" height="1" fill="transparent"/><rect x="21" y="18" width="1" height="1" fill="transparent"/>
            </g>
            <rect x="14" y="10" width="2" height="2" fill="#fff" opacity="0.8"/>
            <rect x="4" y="8" width="2" height="2" fill="#fff" opacity="0.6"/>
            <rect x="24" y="8" width="2" height="2" fill="#fff" opacity="0.6"/>
          </svg>
      </div>

      {/* 2. TEXTO EN PIXEL ART */}
      <div className="header-content-wrapper">
        <p className="pixel-subtitle">...</p>
        <h1 className="pixel-main-title">GABRIELA'S WORLD</h1>
      </div>

      {/* 3. EL ENCAJE (Lace) DE PIXEL ART ABAJO */}
      <div className="pixel-lace-border"></div>
      
    </header>
  );
}