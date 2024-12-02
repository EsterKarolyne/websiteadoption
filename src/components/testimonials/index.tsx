import './styles.css';

interface Testimonial {
  title: string;
  text: string;
 
}

const Testimonials: React.FC = () => {

  const testimonials: Testimonial[] = [
    {
      title: 'Adoção',
      text: 'Encontrar um lar para um animalzinho nunca foi tão fácil e gratificante! Com essa plataforma, encontrei o companheiro que sempre sonhei. Saber que posso oferecer uma vida melhor para ele me enche de felicidade a cada dia.'
    },
    {
      title: 'Conexões',
      text: 'Essa plataforma fez toda a diferença na minha vida! Ela me conectou com o animalzinho perfeito e me deu a oportunidade de oferecer um novo começo. Ver o quanto ele se adaptou e é feliz ao meu lado é uma experiência indescritível!'
    },
    {
      title: 'Transforma vidas',
      text: 'Essa plataforma não só ajudou a mudar a minha vida, mas também a vida do animal que agora faz parte da minha família. A sensação de fazer a diferença e dar uma nova chance a um serzinho que precisa de amor é indescritível. Estou tão feliz com a minha decisão!'
    },
    {
      title: 'Amei',
      text: 'Eu nunca imaginei o impacto que a adoção de um animalzinho poderia ter em minha vida até encontrar essa plataforma. Ela não só me trouxe uma nova companhia, mas também me proporcionou um propósito maior. Transformar vidas, tanto a minha quanto a do meu novo amigo, é algo que eu jamais esquecerei!'
    },
  ];


  return (
    <div className="testimonials-container" id='Depoimentos'>
      <h2 className="testimonials-content-title">Depoimentos 💙</h2>
        <div className="testimonial-cards">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <h3 className="testimonial-title">{testimonial.title}</h3>
              <p className="testimonial-text">{testimonial.text}</p>
            </div>
          ))}
        </div>
    </div>
  );
};

export default Testimonials;