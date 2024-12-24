import React, { useEffect, useState } from 'react';
import Header from './components/header';
import Banner from './components/bannertop';
import AnimalCard from './components/card';
import Testimonials from './components/testimonials';
import AnimalForm from './components/form';
import Footer from './components/footer';
import app from './config/firebase';
import { getDatabase, ref, get } from "firebase/database";

interface IAnimal {
  nomeResponsavel: string;
  endereco?: IEndereco;
  foto: string;
  sexo: string;
  nomeAnimal: string;
  message: string;
  contatoResponsavel: string;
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
    const db = getDatabase(app);
    const dbRef = ref(db, "db-animal");
    const snapshot = await get(dbRef);
    if (snapshot.exists()) {
      setAnimalArray(Object.values(snapshot.val()));
    } else {
      alert("Erro ao buscar dados.");
    }
  };

  useEffect(() => { 
    fetchData();
  }, []);
  console.log(animalArray)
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
          name={animal.nomeAnimal}
          gender={animal.sexo}
          imagem={animal.foto}
          message={animal.message}
          address={animal.endereco ? `${animal.endereco.rua}, ${animal.endereco.numero}, ${animal.endereco.bairro}, ${animal.endereco.cidade} - ${animal.endereco.estado} - ${animal.endereco.referencia}` : 'Endereço não disponível'}
          responsible={animal.nomeResponsavel}
          contact={animal.contatoResponsavel}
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