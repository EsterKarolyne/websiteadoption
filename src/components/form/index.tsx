import React, { useState } from 'react';
import './styles.css';

const AnimalForm: React.FC = () => {
  const [formData, setFormData] = useState({
    nome_responsavel: '',
    contato_responsavel: '',
    message: '',
    bairro: '',
    cidade: '',
    numero: '',
    rua: '',
    nome_animal: '',
    sexo_animal_check: '',
  });

  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | undefined>(undefined);
  const [isSubmitted, setIsSubmitted] = useState(false);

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
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitted(true);
    console.log('Form submitted', formData, image);

    const formDataToSend = new FormData();

    (Object.keys(formData) as (keyof typeof formData)[]).forEach((key) => {
        formDataToSend.append(key, formData[key]);
    });

    if (image) {
        formDataToSend.append('image', image);
    }

    try {
      const apiUrl = process.env.REACT_APP_API_URL;
        const response = await fetch(`${apiUrl}`, {
            method: 'POST',
            body: formDataToSend, 
        });

        if (response.ok) {
            const result = await response.json(); 
            console.log('Form submitted successfully', result);
        } else {
            const errorText = await response.text(); 
            console.error('Error submitting form:', errorText);
        }
    } catch (error) {
        console.error('Error submitting form', error);
    }
    setTimeout(() => {
      setFormData({
        nome_responsavel: '',
        contato_responsavel: '',
        cidade: '',
        bairro: '',
        rua: '',
        numero: '',
        nome_animal: '',
        message: '',
        sexo_animal_check: ''
      });
      setImage(null);
      setIsSubmitted(false);
    }, 1000); 
};
const handleInvalidInput = (event: React.FormEvent<HTMLInputElement>) => {
  const target = event.currentTarget as HTMLInputElement;

  if (target.validity.valueMissing) {
    target.setCustomValidity(`Este campo é obrigatório.`);
  } else if (target.validity.patternMismatch) {
    target.setCustomValidity(`Por favor, insira um valor no formato correto.`);
  } else if (target.validity.tooShort) {
    target.setCustomValidity(`Por favor, insira pelo menos ${target.minLength} caracteres.`);
  } else {
    target.setCustomValidity('');
  }
};
const handleInput = (event: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  const target = event.currentTarget as HTMLInputElement | HTMLTextAreaElement;
  target.setCustomValidity('');
};
const handleInvalidTextarea = (event: React.FormEvent<HTMLTextAreaElement>) => {
  const target = event.currentTarget as HTMLTextAreaElement;
  
  if (target.validity.valueMissing) {
    target.setCustomValidity(`Este campo é obrigatório.`);
  } else if (target.validity.tooShort) {
    target.setCustomValidity(`Por favor, insira pelo menos ${target.minLength} caracteres.`);
  } else {
    target.setCustomValidity('');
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
            minLength={3}
            maxLength={50}
            onInvalid={handleInvalidInput}
            onInput={handleInput}
           
          />
        </div>
        <div>
          <label htmlFor="contato_responsavel">Número para contato:</label>
          <input
            type="tel"
            id="contato_responsavel"
            name="contato_responsavel"
            value={formData.contato_responsavel}
            onChange={handleChange}
            
            required
            pattern="\d{10,15}"
            title="Por favor, insira um número de contato válido (10 a 15 dígitos)."
            onInvalid={handleInvalidInput}
            onInput={handleInput}
            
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
            minLength={3}
            maxLength={50}
            onInvalid={handleInvalidInput}
            onInput={handleInput}
            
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
            minLength={3}
            maxLength={50}
            onInvalid={handleInvalidInput}
            onInput={handleInput}
            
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
            maxLength={30}
            onInvalid={handleInvalidInput}
            onInput={handleInput}
            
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
            pattern="^\d+$"
            title="Por favor, insira apenas números."
            onInvalid={handleInvalidInput}
            onInput={handleInput}
            
          />
        </div>
      </div>

      <h4 className="animal-form-group">Características do Animal:</h4>
      <div className="animal-form-group animal-form-data">
        <div className="photo-animal">
          <input 
            type="file" 
            id="fileInput" 
            onChange={onImageChange} 
            className="filetype" 
            accept="image/*" 
            required
          />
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
            
            required
            minLength={3}
            maxLength={50}
            onInvalid={handleInvalidInput}
            onInput={handleInput}
            
          />
        </div>
        <div className="animal-sexo">
          <label htmlFor="sexo-macho">Macho</label>
          <input
            type="radio"
            id="sexo-macho"
            name="sexo_animal_check"
            value="Macho"
            onChange={handleChange}
            required
          />
          <label htmlFor="sexo-femea">Fêmea</label>
          <input
            type="radio"
            id="sexo-femea"
            name="sexo_animal_check"
            value="Fêmea"
            onChange={handleChange}
            required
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
          minLength={10}
          maxLength={500}
          onInvalid={handleInvalidTextarea}
          onInput={handleInput}
          
        />
      </div>

      <button type="submit" className="animal-form-button">Cadastrar</button>

      {isSubmitted && <p className="success-message">Formulário enviado com sucesso!</p>}
    </form>
  </div>
  );
};

export default AnimalForm;