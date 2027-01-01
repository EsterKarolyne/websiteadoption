import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/header';
import Banner from './components/bannertop';
import AnimalCard from './components/card';
import StatusFilter, { FilterValue } from './components/filter';
import Testimonials from './components/testimonials';
import AnimalForm from './components/form';
import Feedback from './components/feedback';
import Footer from './components/footer';
import Warning from './components/warning';
import { getImageUrl, getStatus, IAnimal } from './utils/animal';

const App: React.FC = () => {
  const [animals, setAnimals] = useState<IAnimal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filter, setFilter] = useState<FilterValue>('disponivel');

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const apiUrl = process.env.REACT_APP_API_URL;
      if (!apiUrl) {
        throw new Error('REACT_APP_API_URL não foi definida');
      }
      const response = await fetch(apiUrl);
      if (!response.ok) {
        throw new Error(`A API respondeu ${response.status}`);
      }
      const data = await response.json();
      setAnimals(data.rows || []);
    } catch (err) {
      console.error('Erro ao buscar os animais', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const items = useMemo(
    () => animals.map((animal) => ({ animal, status: getStatus(animal) })),
    [animals]
  );
  const adopted = items.filter((item) => item.status === 'adotado').length;
  const counts = {
    disponivel: items.length - adopted,
    adotado: adopted,
    todos: items.length,
  };
  const visible = items.filter((item) => filter === 'todos' || item.status === filter);

  return (
    <div className="App">
      <Header />
      <main>
        <Banner />
        <h2 className="title" id="Adoção">Ache um amigo!</h2>
        <p className="subtitle">Animais cadastrados 🐾</p>
        <StatusFilter value={filter} counts={counts} onChange={setFilter} />

        <div className="list-message" aria-live="polite">
          {loading && <p>Carregando os animais...</p>}
          {!loading && error && (
            <>
              <p>Não foi possível carregar os animais agora.</p>
              <button type="button" className="button button-red" onClick={fetchData}>Tentar de novo</button>
            </>
          )}
          {!loading && !error && visible.length === 0 && <p>Nenhum animal nesta lista por enquanto.</p>}
        </div>

        <div className="cards-container">
          {visible.map(({ animal, status }) => (
            <AnimalCard
              key={animal.animal_id}
              id={animal.animal_id}
              status={status}
              name={animal.nome_animal}
              gender={animal.sexo_animal_check}
              imagem={getImageUrl(animal.foto)}
              message={animal.message}
              address={`${animal.rua}, ${animal.numero}, ${animal.bairro}, ${animal.cidade}`}
              responsible={animal.nome_responsavel}
              contact={animal.contato_responsavel}
            />
          ))}
        </div>

        <AnimalForm onSaved={fetchData} />
        <Testimonials />
        <Feedback />
        <Warning />
      </main>
      <Footer />
    </div>
  );
};

export default App;
