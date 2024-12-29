import React, { useEffect, useState } from 'react';
import Header from './components/header';
import Banner from './components/bannertop';
import AnimalCard from './components/card';
import Testimonials from './components/testimonials';
import AnimalForm from './components/form';
import Footer from './components/footer';
import Warning from './components/warning';
interface IAnimal {
  nome_responsavel: string;
  bairro: string;
  cidade: string;
  numero: string;
  rua: string;
  foto: string;
  sexo: string;
  nome_animal: string;
  message: string;
  contato_responsavel: string;
}
const App: React.FC = () => {
  const [animalArray, setAnimalArray] = useState<IAnimal[]>([]);

  const fetchData = async () => {
    const response = await fetch('http://localhost:3000/api/animais', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });
    const data = await response.json();
    setAnimalArray(data);
  };

  useEffect(() => { 
    fetchData();
  }, []);

  const getGoogleDriveImageUrl = (url: string) => {
    const urlObj = new URL(url);
    const imageId = urlObj.searchParams.get('id');
    return imageId ? `https://drive.google.com/file/d/${imageId}/preview` : url;
  };
  return (
    <div className="App">
      <Header /> 
      <Banner />
      <h2 className="title" id='Adoção'>Ache um amigo!</h2>
      <span className="subtitle">Animais disponíveis para adoção 🐾</span>
      <div className="cards-container">
        {animalArray.map((animal, index) => (
          <AnimalCard
          key={index}
          name={animal.nome_animal}
          gender={animal.sexo}
          imagem={getGoogleDriveImageUrl(animal.foto)}
          message={animal.message}
          address={`${animal.rua}, ${animal.numero}, ${animal.bairro}, ${animal.cidade}`}
          responsible={animal.nome_responsavel}
          contact={animal.contato_responsavel}
          />
        ))}
      </div>
      <AnimalForm />
      
      <Testimonials />
      <Warning />
      <Footer />
    </div>
  );
}

export default App;