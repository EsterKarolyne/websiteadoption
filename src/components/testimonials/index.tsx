import { useState } from 'react';
import './styles.css';

interface Testimonial {
  title: string;
  text: string;
 
}

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      title: 'Educação',
      text: 'Tudo o que contribui para o desenvolvimento das pessoas, é tudo que cria ou aperfeiçoa habilidades.',
      
    },
    {
      title: 'Tecnologia',
      text: 'Nosso combustível. Temos paixão por tudo o que ela proporciona, estamos sempre buscando novas soluções disruptivas e tecnológicas que nos ajudem a romper barreiras para levar nossas soluções em educação para qualquer canto do mundo!',
      
    },
    {
      title: 'Transformar vidas',
      text: 'Nosso principal objetivo. Acreditamos que educação amplia oportunidade, e a oportunidade...',
      
    },
    {
      title: 'Transformar vidas',
      text: 'Nosso principal objetivo. Acreditamos que educação amplia oportunidade, e a oportunidade...',
      
    },
  ];

  const handleNextTestimonial = () => {
    setActiveIndex((prevIndex:any) => {
      const nextIndex = (prevIndex + 1) % testimonials.length;
      return nextIndex;
    });
  };

  const handlePrevTestimonial = () => {
    setActiveIndex((prevIndex: any) => {
      const newIndex = prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1;
      return newIndex;
    });
  };

  return (
    <div className="testimonials-container">
      <h2 className="testimonials-content-title">Depoimentos 💙🎇🐾</h2>
      <div className="testimonials-carousel">
        <button className="testimonials-prev" onClick={handlePrevTestimonial}>
          &lt;
        </button>
        <div className="testimonial-cards">
          {testimonials.slice(activeIndex, activeIndex + 3).map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <h3 className="testimonial-title">{testimonial.title}</h3>
              <p className="testimonial-text">{testimonial.text}</p>
            </div>
          ))}
        </div>
        <button className="testimonials-next" onClick={handleNextTestimonial}>
          &gt;
        </button>
      </div>
    </div>
  );
};

export default Testimonials;