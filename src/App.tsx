
import Header from './components/header';
import Banner from './components/bannertop';
import AnimalCard from './components/card';
import Testimonials from './components/testimonials';
import AnimalForm from './components/form';
import Footer from './components/footer';
import app from './config/firebase';
import { getDatabase, ref, get } from "firebase/database";
import { useEffect, useState } from 'react';
interface IAnimal {
  nomeResponsavel: string;
  endereco: string;
  foto: string;
  porte: string;
  sexo: string;
  raca: string;
  nome: string;
  name: string,
  breed: string,
  gender: string,
  size: string,
  superpower: string,
  responsible: string,
  details: string,
  contact: string,
  imagem: string,
  contatoResponsavel: string,

}
function App() {
  const [animalArray, setAnimalArray] = useState([]);

  const fetchData = async () => {
    const db = getDatabase(app);
    const dbRef = ref(db, "db-animal");
    const snapshot = await get(dbRef);
    if(snapshot.exists()) {
      setAnimalArray(Object.values(snapshot.val()));
    } else {
      alert("error");
    }
  }
useEffect(() => { 
  fetchData();
}
, []);

  return (
    <div className="App">
       <Header /> 
        <Banner />
        <h2 className="title" id='Adoção'>Ache um amigo!</h2>
        <span className="subtitle">animais disponíveis para adoção  🐾</span>
        <div className="cards-container">
        {animalArray.map((animal: IAnimal, index) => (
        <AnimalCard
        key={index}
        name={animal.nome}
        breed={animal.raca}
        gender={animal.sexo}
        size={animal.porte}
        imagem={animal.foto}
        description={animal.details}
        superpower={animal.endereco}
        responsible={animal.nomeResponsavel}
        details={animal.details}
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

