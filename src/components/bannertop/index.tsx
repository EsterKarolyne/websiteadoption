import React from 'react';
import './styles.css';
const Banner: React.FC = () => {
  return (
    <div className="banner">
      <img className="banner-top-img" src="dogs.jpg" alt="Dogs looking out from a wall" />
      <div className="overlay"></div> 
      <div className="banner-content">
        <h2 className="banner-title">#NOSSO PROPÓSITO</h2>
        <h1 className="banner-heading">Transforme vidas</h1>
        <div className="banner-actions">
          <div>
            <p>ACHE UM ANIMAL QUE PRECISA DE AJUDA</p>
          </div>
          <div className="arrow">
        <span></span>
        <span></span>
        <span></span>
    </div>

          <div>
            <p>CADASTRE EM NOSSO SITE</p>
          </div>
          <div className="arrow">
        <span></span>
        <span></span>
        <span></span>
    </div>
          <div>
            <p>MANTENHA CONTADO COM A PESSOA INTERESSADA</p>
          </div>
          <div className="arrow">
        <span></span>
        <span></span>
        <span></span>
    </div>
          <div>
            <p>TRASNFOME VIDAS COM A ADOÇÃO</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;