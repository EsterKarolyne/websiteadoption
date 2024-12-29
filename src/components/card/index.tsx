import React from 'react';
import './styles.css';

interface AnimalCardProps {
  name: string;
  gender: string;
  message: string;
  imagem: string;
  address: string;
  responsible: string;
  contact: string;
}

const AnimalCard: React.FC<AnimalCardProps> = ({
  name,
  gender,
  imagem,
  message,
  address,
  responsible, 
  contact
}) => {
  return (
    <div className="animal-card">
      <div className="animal-card-content">
      <iframe className="animal-card-image" src={imagem} style={{ border: 0 }} title={`Imagem de animal`}></iframe>
        <h2 className="animal-card-name">{name}</h2>
        <div className="animal-card-info">
          <p>{gender}</p>
        </div>
        <div className="animal-card-details">
        <p className="animal-card-details-title">Endereço:</p>
          <p className="animal-card-details-subtitle">{address}</p>
          <p className="animal-card-details-title">Detalhes:</p>
          <p className="animal-card-details-subtitle">{message}</p>
          <p className="animal-card-details-title">Responsável:</p>
          <p className="animal-card-details-subtitle">{responsible}</p>
          <p className="animal-card-details-title">Contato:</p>
          <p className="animal-card-details-subtitle">{contact}</p>
        </div>
      </div>
    </div>
  );
};

export default AnimalCard;