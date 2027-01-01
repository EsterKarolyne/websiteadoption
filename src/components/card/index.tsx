import React from 'react';
import './styles.css';
import { AnimalStatus, getAdoptionReportUrl, getWhatsAppUrl } from '../../utils/animal';

interface AnimalCardProps {
  id: number;
  status: AnimalStatus;
  name: string;
  gender: string;
  message: string;
  imagem: string;
  address: string;
  responsible: string;
  contact: string;
}

const AnimalCard: React.FC<AnimalCardProps> = ({
  id,
  status,
  name,
  gender,
  imagem,
  message,
  address,
  responsible,
  contact,
}) => {
  const isAdopted = status === 'adotado';

  return (
    <article className={`animal-card ${isAdopted ? 'animal-card-adopted' : ''}`}>
      <div className="animal-card-photo">
        {imagem ? (
          <iframe className="animal-card-image" src={imagem} loading="lazy" title={`Foto de ${name}`}></iframe>
        ) : (
          <div className="animal-card-image animal-card-no-image">Foto indisponível</div>
        )}
      </div>
      <div className="animal-card-content">
        <p className={`animal-card-status animal-card-status-${status}`}>
          {isAdopted ? 'Adotado' : 'Disponível'}
        </p>
        <div className="animal-card-heading">
          <h3 className="animal-card-name">{name}</h3>
          <p className="animal-card-gender">{gender}</p>
        </div>
        <div className="animal-card-details">
          <p className="animal-card-message">{message}</p>
          {!isAdopted && (
            <dl>
              <dt>Endereço</dt>
              <dd>{address}</dd>
              <dt>Responsável</dt>
              <dd>{responsible}</dd>
              <dt>Contato</dt>
              <dd>{contact}</dd>
            </dl>
          )}
        </div>
        {!isAdopted && (
          <div className="animal-card-actions">
            <a
              className="button animal-card-button"
              href={getWhatsAppUrl(contact, `Olá! Vi ${name} no site Adote com um Clique e tenho interesse na adoção.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Conversar no WhatsApp
            </a>
            <a
              className="animal-card-link"
              href={getAdoptionReportUrl(id, name)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Avisar que foi adotado
            </a>
          </div>
        )}
      </div>
    </article>
  );
};

export default AnimalCard;
