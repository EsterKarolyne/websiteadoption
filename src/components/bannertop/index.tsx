import React from 'react';
import './styles.css';
const Banner: React.FC = () => {
  return (
    <div className="banner">
      <img src="dogs.jpg" alt="Dogs looking out from a wall" />
      <div className="overlay"></div> 
      <div className="banner-content">
        <h2 className="banner-title">#NOSSO PROPÓSITO</h2>
        <h1 className="banner-heading">Transforme vidas</h1>
        <div className="banner-actions">
          <div>
            <p>ACHE UM ANIMAL QUE PRECISA DE AJUDA</p>
          </div>
          <div>
            <p>CADASTRE EM NOSSO SITE</p>
          </div>
          <div>
            <p>M,ANTENHA CONTADO COM A PESSOA INTERESSADA</p>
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