import React from 'react';
import './styles.css';
import site from '../../config/site.json';

// A seção só aparece depois que o link do Google Forms é preenchido em src/config/site.json.
const Feedback: React.FC = () => {
  if (!site.formsUrl) {
    return null;
  }
  return (
    <section className="feedback" id="opiniao">
      <h2 className="title">Sua opinião ajuda a melhorar o site</h2>
      <p>Usou o site? Responda a um formulário rápido, sem precisar se identificar.</p>
      <a className="button button-red" href={site.formsUrl} target="_blank" rel="noopener noreferrer">
        Responder ao formulário
      </a>
    </section>
  );
};

export default Feedback;
