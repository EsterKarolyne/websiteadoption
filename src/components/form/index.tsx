import React, { useState } from 'react';
import './styles.css';
interface AnimalFormData {
  message: string | number | readonly string[] | undefined;
  name: string;
  email: string;
  // Add more fields as needed (e.g., breed, age, description, etc.)
}

const AnimalForm: React.FC = () => {
  const [formData, setFormData] = useState<AnimalFormData>({
    name: '',
    email: '',
    message: '',
    // Initialize other fields
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Handle form submission logic here (e.g., send data to a server)
    console.log('Form submitted:', formData);
  };

  return (
    <div className="animal-form-content">
    <img className="animal-form-img" src="cat.jpg" alt="" />
    
    <form className="animal-form" onSubmit={handleSubmit}>
      <h2 className="animal-form-title">Cadastro de animais</h2>
      <div className="animal-form-group">
        <label htmlFor="name">Insira seu nome:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
      </div>
      <div className="animal-form-group">
        <label htmlFor="email">Insira seu melhor e-mail:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>
      {/* Add more input fields as needed */}
      <div className="animal-form-group">
        <label htmlFor="message">Mensagem:</label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={()=>handleChange}
        />
      </div>
      <button type="submit" className="animal-form-button">
        Cadastrar
      </button>
    </form>
    </div>
  );
};

export default AnimalForm;