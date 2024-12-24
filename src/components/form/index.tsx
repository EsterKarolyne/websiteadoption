import React, { useState } from 'react';
import './styles.css';
import { getDatabase, push, ref, set } from 'firebase/database';
import app from '../../config/firebase';

const AnimalForm: React.FC = () => {
  const [image, setImage] = useState<string>('');
  const [formData, setFormData] = useState({
    nomeResponsavel: '',
    contatoResponsavel: '',
    message: '',
    endereco: {
      bairro: '',
      cidade: '',
      estado: '',
      numero: '',
      rua: '',
      referencia: '',
    },
    nomeAnimal: '',
    sexo: '',
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    if (name in formData.endereco) {
      setFormData((prevData) => ({
        ...prevData,
        endereco: {
          ...prevData.endereco,
          [name]: value,
        },
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      await saveData(formData);
      alert("Dados salvos com sucesso");
    } catch (error) {
      alert("Erro ao salvar os dados");
      console.error(error);
    }
  };

  const saveData = async (data: any) => {
    const db = getDatabase(app);
    const newDocRef = push(ref(db, "db-animal"));
    await set(newDocRef, {
      nomeResponsavel: data.nomeResponsavel,
      contatoResponsavel: data.contatoResponsavel,
      message: data.message,
      endereco: data.endereco,
      foto: image,
      sexo: data.sexo,
      nomeAnimal: data.nomeAnimal,
    });
  };

  const onImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      const imageUrl = URL.createObjectURL(file); 
      setImage(imageUrl);
    }
  };

  return (
    <div className="animal-form-content" id="cadastro">
      <form className="animal-form" onSubmit={handleSubmit}>
        <h2 className="animal-form-title">Cadastro de Animais</h2>
        
        <div className="animal-form-group animal-tutor-form">
          <div>
            <label htmlFor="nomeResponsavel">Insira seu nome:</label>
            <input
              type="text"
              id="nomeResponsavel"
              name="nomeResponsavel"
              value={formData.nomeResponsavel}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="contatoResponsavel">Contato:</label>
            <input
              type="tel"
              id="contatoResponsavel"
              name="contatoResponsavel"
              value={formData.contatoResponsavel}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <h4>Endereço onde o animal foi visto:</h4>
        <div className="animal-form-group endereco">
          <div>
            <label htmlFor="cidade">Cidade:</label>
            <input
              id="cidade"
              name="cidade"
              value={formData.endereco.cidade}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="bairro">Bairro:</label>
            <input
              id="bairro"
              name="bairro"
              value={formData.endereco.bairro}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="rua">Rua:</label>
            <input
              id="rua"
              name="rua"
              value={formData.endereco.rua}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="numero">Número:</label>
            <input
              id="numero"
              name="numero"
              value={formData.endereco.numero}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        
        <div className="animal-form-group">
          <label htmlFor="referencia">Referência:</label>
          <input
            id="referencia"
            name="referencia"
            value={formData.endereco.referencia}
            onChange={handleChange}
          />
        </div>

        <h4 className="animal-form-group">Características do Animal:</h4>
        <div className="animal-form-group animal-form-data">
          <div className="photo-animal">
            <input type="file" onChange={onImageChange} className="filetype" />
            <img className="photo-form" alt="preview" src={image} />
          </div>
          <div>
            <label htmlFor="nomeAnimal">Nome do Animal:</label>
            <input
              type="text"
              id="nomeAnimal"
              name="nomeAnimal"
              value={formData.nomeAnimal}
              onChange={handleChange}
            />
          </div>
          <div className="animal-sexo">
            <label>Macho</label>
            <input
              type="radio"
              id="sexo-macho"
              name="sexo"
              value="Macho"
              onChange={handleChange}
            />
            <label>Fêmea</label>
            <input
              type="radio"
              id="sexo-femea"
              name="sexo"
              value="Fêmea"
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
            onChange={handleChange}
            placeholder="Descreva a situação, raça, porte, temperamento..."
            required
          />
        </div>

        <button type="submit" className="animal-form-button">Cadastrar</button>
      </form>
    </div>
  );
};

export default AnimalForm;