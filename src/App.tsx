import React from 'react';
import Header from './components/header';
import Banner from './components/bannertop';
import AnimalCard from './components/card';
import Testimonials from './components/testimonials';
import AnimalForm from './components/form';
import Footer from './components/footer';
function App() {
  return (
    <div className="App">
       <Header /> 
        <Banner />
        <h2 className="title">Ache um amigo!</h2>
        <span className="subtitle">animais disponíveis para adoção</span>
        <div className="cards-container">
        <AnimalCard
        name="Micah Sivitz"
        breed="Viralata"
        gender="Fêmea"
        size="pequeno"
        age="aprox 1 anos"
        imageUrl="card.jpg" 
        description="Inspiring others to do their best work."
        superpower="Asking why"
        responsible="Prioritizing"
        details="The mask tool. It makes me feel like a magician. The mask tool. It makes me feel like a magician."
        contact="The mask tool. It makes me feel like a magician."
        personality="Introvert" // Assuming "Introvert" corresponds to the slider position
      />
      <AnimalCard
        name="Micah Sivitz"
        breed="Viralata"
        gender="Fêmea"
        size="pequeno"
        age="aprox 1 anos"
        imageUrl="card.jpg" 
        description="Inspiring others to do their best work."
        superpower="Asking why"
        responsible="Prioritizing"
        details="The mask tool. It makes me feel like a magician. The mask tool. It makes me feel like a magician."
        contact="The mask tool. It makes me feel like a magician."
        personality="Introvert" // Assuming "Introvert" corresponds to the slider position
      />
      <AnimalCard
        name="Micah Sivitz"
        breed="Viralata"
        gender="Fêmea"
        size="pequeno"
        age="aprox 1 anos"
        imageUrl="card.jpg" 
        description="Inspiring others to do their best work."
        superpower="Asking why"
        responsible="Prioritizing"
        details="The mask tool. It makes me feel like a magician. The mask tool. It makes me feel like a magician."
        contact="The mask tool. It makes me feel like a magician."
        personality="Introvert" // Assuming "Introvert" corresponds to the slider position
      />
       <AnimalCard
        name="Micah Sivitz"
        breed="Viralata"
        gender="Fêmea"
        size="pequeno"
        age="aprox 1 anos"
        imageUrl="card.jpg" 
        description="Inspiring others to do their best work."
        superpower="Asking why"
        responsible="Prioritizing"
        details="The mask tool. It makes me feel like a magician. The mask tool. It makes me feel like a magician."
        contact="The mask tool. It makes me feel like a magician."
        personality="Introvert" // Assuming "Introvert" corresponds to the slider position
      />
       <AnimalCard
        name="Micah Sivitz"
        breed="Viralata"
        gender="Fêmea"
        size="pequeno"
        age="aprox 1 anos"
        imageUrl="card.jpg" 
        description="Inspiring others to do their best work."
        superpower="Asking why"
        responsible="Prioritizing"
        details="The mask tool. It makes me feel like a magician. The mask tool. It makes me feel like a magician."
        contact="The mask tool. It makes me feel like a magician."
        personality="Introvert" // Assuming "Introvert" corresponds to the slider position
      />
       <AnimalCard
        name="Micah Sivitz"
        breed="Viralata"
        gender="Fêmea"
        size="pequeno"
        age="aprox 1 anos"
        imageUrl="card.jpg" 
        description="Inspiring others to do their best work."
        superpower="Asking why"
        responsible="Prioritizing"
        details="The mask tool. It makes me feel like a magician. The mask tool. It makes me feel like a magician."
        contact="The mask tool. It makes me feel like a magician."
        personality="Introvert" // Assuming "Introvert" corresponds to the slider position
      />
      </div>
      <AnimalForm />
      <Testimonials />
      
      <Footer />
    </div>
  );
}

export default App;
