import React from 'react';
import './styles.css';
interface AnimalCardProps {
  name: string;
  breed: string;
  gender: string;
  size: string;
  age: string;
  imageUrl: string;
  description: string;
  superpower: string;
  responsible: string;
  details: string;
  contact: string;
  personality: string;
}

const AnimalCard: React.FC<AnimalCardProps> = ({
  name,
  breed,
  gender,
  size,
  age,
  imageUrl,
  description,
  superpower,
  responsible,
  details,
  contact,
  personality,
}) => {
  return (
    <div className="animal-card">
      
      <div className="animal-card-content">
      <img src={imageUrl} alt={name} className="animal-card-image" />
        <h2 className="animal-card-name">{name}</h2>
        <div className="animal-card-info">
          <p>{breed}</p>
          <p>{gender}</p>
          <p>{size}</p>
          <p>{age}</p>
        </div>
        <div className="animal-card-details">
          <p className="animal-card-details-title">Responsável:</p>
          <p className="animal-card-details-subtitle">{responsible}</p>
          <p className="animal-card-details-title">Detalhes:</p>
          <p className="animal-card-details-subtitle">{details}</p>
          <p className="animal-card-details-title">Contato:</p>
          <p className="animal-card-details-subtitle"> {contact}</p>
        </div>
        <div className="animal-card-personality">
          <p className="animal-card-personality-label">Introvert</p>
          <div className="animal-card-personality-slider">
            {/* Customize the slider based on personality */}
            <div className="animal-card-personality-indicator" style={{ left: '30%' }} />
          </div>
          <p className="animal-card-personality-label">Extrovert</p>
        </div>
      </div>
    </div>
  );
};

export default AnimalCard;