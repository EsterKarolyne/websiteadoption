import React from 'react';
import './styles.css';

const steps = [
  'Ache um animal que precisa de ajuda',
  'Cadastre em nosso site',
  'Mantenha contato com a pessoa interessada',
  'Transforme vidas com a adoção',
];

const Banner: React.FC = () => {
  return (
    <section className="banner">
      <img className="banner-top-img" src="dogs.jpg" alt="Quatro cachorros olhando por cima de um muro" />
      <div className="overlay"></div>
      <div className="banner-content">
        <p className="banner-title">#NossoPropósito</p>
        <h1 className="banner-heading">Transforme vidas</h1>
        <div className="banner-buttons">
          <a className="button button-red" href="#Adoção">Quero adotar</a>
          <a className="button button-outline" href="#cadastro">Cadastrar um animal</a>
        </div>
        <ol className="banner-steps">
          {steps.map((step) => (
            <li key={step}>
              <span className="banner-step-text">{step}</span>
              <span className="arrow" aria-hidden="true">
                <span></span>
                <span></span>
                <span></span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Banner;
