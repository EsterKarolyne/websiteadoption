import React, { useState } from 'react';
import './styles.css';
interface AnimalFormData {
  message: string | number | readonly string[] | undefined;
  name: string;
  email: string;
  city: string;
  Bairro: string;
  Rua: string;
  Numero: string;
  referencia: string;
  nome: string;
  raca: string;
  porte: string;
  sexo: string;
  imagem: string;
}

const AnimalForm: React.FC = () => {
  const [image, setImage] = useState('');
  const [formData, setFormData] = useState<AnimalFormData>({
    name: '',
    email: '',
    message: '',
    city: '',
    Bairro: '',
    Rua: '',
    Numero: '',
    referencia: '',
    nome: '',
    raca: '',
    porte: '',
    sexo: '',
    imagem: ''
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    console.log('Form submitted:', formData);
  };
  

  const onImageChange = (event:any) => {
    if (event.target.files && event.target.files[0]) {
      setImage(URL.createObjectURL(event.target.files[0]));
    }
  }

  return (
    <div className="animal-form-content" id='cadastro'>
      
      <form className="animal-form" onSubmit={handleSubmit}>
        <h2 className="animal-form-title">Cadastro de animais</h2>
        
        <div className="animal-form-group animal-tutor-form">
          <div>
            <label htmlFor="name">Insira seu nome:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="email">Contato:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
        </div>
  
        <h4>Endereço no qual o animal foi visto:</h4>
        <div className="animal-form-group endereco">
          <div>
            <label htmlFor="city">Cidade:</label>
            <input
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="Bairro">Bairro:</label>
            <input
              id="Bairro"
              name="Bairro"
              value={formData.Bairro}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="Rua">Rua:</label>
            <input
              id="Rua"
              name="Rua"
              value={formData.Rua}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="Numero">Número:</label>
            <input
              id="Numero"
              name="Numero"
              value={formData.Numero}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="animal-form-group">
          <label htmlFor="referencia">Referência:</label>
          <input
            id="referencia"
            name="referencia"
            value={formData.referencia}
            onChange={handleChange}
          />
        </div>
  
        <h4 className='animal-form-group'>Características do animal:</h4>
        <div className="animal-form-group animal-form-data">
          <div>
          <div className='photo-animal'>
          <input type="file" onChange={onImageChange} className="filetype" />
          <img  className='photo-form' alt="preview" src={image} />
      </div>
          </div>
          <div>
            <label htmlFor="nome">Nome:</label>
            <input
              type="text"
              id="nome"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="raca">Raça:</label>
            <input
              type="text"
              id="raca"
              name="raca"
              value={formData.raca}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="porte">Porte:</label>
            <input
              type="text"
              id="porte"
              name="porte"
              value={formData.porte}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="sexo">Sexo:</label>
            <input
              type="text"
              id="sexo"
              name="sexo"
              value={formData.sexo}
              onChange={handleChange}
            />
          </div>
        </div>
  
       
        <div className="animal-form-group">
          <label htmlFor="message">Detalhe sobre a situação:</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={()=>handleChange}
          />
        </div>
  
        <button type="submit" className="animal-form-button">Cadastrar</button>
      </form>
    </div>
  );
};

export default AnimalForm;