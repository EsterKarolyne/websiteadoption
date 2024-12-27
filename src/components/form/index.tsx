import React, { useState } from 'react';
import './styles.css';

const AnimalForm: React.FC = () => {
  const [formData, setFormData] = useState({
    nome_responsavel: '',
    contato_responsavel: '',
    message: '',
    bairro: '',
    cidade: '',
    estado: '',
    numero: '',
    rua: '',
    referencia: '',
    nome_animal: '',
    sexo: '',
  });

  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | undefined>(undefined);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const onImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
      console.log(file);
    }
  };
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log('Form submitted', formData, image);

    const formDataToSend = new FormData();

    // Adiciona todos os campos do formulário ao FormData
    (Object.keys(formData) as (keyof typeof formData)[]).forEach((key) => {
        formDataToSend.append(key, formData[key]);
    });

    // Adiciona a imagem ao FormData
    if (image) {
        formDataToSend.append('image', image); // O nome deve ser o mesmo que você está usando no multer
    }

    try {
        const response = await fetch('http://localhost:3000/api/animais', {
            method: 'POST',
            body: formDataToSend, // Envia o FormData
            // Não defina 'Content-Type' ao usar FormData
        });

        if (response.ok) {
            const result = await response.json(); // Processa a resposta como JSON
            console.log('Form submitted successfully', result);
        } else {
            const errorText = await response.text(); // Pega o texto do erro
            console.error('Error submitting form:', errorText);
        }
    } catch (error) {
        console.error('Error submitting form', error);
    }
};

  return (
    <div className="animal-form-content" id="cadastro">
      <form className="animal-form" onSubmit={handleSubmit}>
        <h2 className="animal-form-title">Cadastro de Animais</h2>
        
        <div className="animal-form-group animal-tutor-form">
          <div>
            <label htmlFor="nome_responsavel">Insira seu nome:</label>
            <input
              type="text"
              id="nome_responsavel"
              name="nome_responsavel"
              value={formData.nome_responsavel}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="contato_responsavel">Contato:</label>
            <input
              type="tel"
              id="contato_responsavel"
              name="contato_responsavel"
              value={formData.contato_responsavel}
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
              value={formData.cidade}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="bairro">Bairro:</label>
            <input
              id="bairro"
              name="bairro"
              value={formData.bairro}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="rua">Rua:</label>
            <input
              id="rua"
              name="rua"
              value={formData.rua}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="numero">Número:</label>
            <input
              id="numero"
              name="numero"
              value={formData.numero}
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
            value={formData.referencia}
            onChange={handleChange}
          />
        </div>

        <h4 className="animal-form-group">Características do Animal:</h4>
        <div className="animal-form-group animal-form-data">
          <div className="photo-animal">
          <input type="file" id="fileInput" onChange={onImageChange} className="filetype" />
          {imagePreview && <img className="photo-form" alt="preview" src={imagePreview} />}
          </div>
          <div>
            <label htmlFor="nome_animal">Nome do Animal:</label>
            <input
              type="text"
              id="nome_animal"
              name="nome_animal"
              value={formData.nome_animal}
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