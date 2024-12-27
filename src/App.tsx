import React, { useEffect, useState } from 'react';
import Header from './components/header';
import Banner from './components/bannertop';
import AnimalCard from './components/card';
import Testimonials from './components/testimonials';
import AnimalForm from './components/form';
import Footer from './components/footer';
interface IAnimal {
  nome_responsavel: string;
  endereco?: IEndereco;
  foto: string;
  sexo: string;
  nome_animal: string;
  message: string;
  contato_responsavel: string;
}
interface IEndereco {
  referencia: any;
  bairro: string;
  cidade: string;
  estado: string;
  numero: string;
  rua: string;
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
    console.log(data)
    setAnimalArray(data);
  };

  useEffect(() => { 
    fetchData();
  }, []);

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
          imagem={"https://drive.google.com/uc?id=1X_P-DVk8zlP_LWHcGfyKd7Qdz0stNzLM"}
          message={animal.message}
          address={animal.endereco ? `${animal.endereco.rua}, ${animal.endereco.numero}, ${animal.endereco.bairro}, ${animal.endereco.cidade} - ${animal.endereco.estado} - ${animal.endereco.referencia}` : 'Endereço não disponível'}
          responsible={animal.nome_responsavel}
          contact={animal.contato_responsavel}
          />
        ))}
      </div>
      <AnimalForm />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;