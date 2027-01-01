import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import { getImageUrl, getStatus, getWhatsAppUrl, IAnimal } from './utils/animal';

const animal: IAnimal = {
  animal_id: 1,
  nome_responsavel: 'Pessoa Teste',
  bairro: 'Olaria',
  cidade: 'Nova Friburgo',
  numero: '10',
  rua: 'Rua Teste',
  foto: 'https://drive.google.com/open?id=abc',
  sexo_animal_check: 'Fêmea',
  nome_animal: 'Luna',
  message: 'Dócil e de porte médio.',
  contato_responsavel: '22999990000',
};

const mockApi = (rows: IAnimal[], ok = true) => {
  process.env.REACT_APP_API_URL = 'http://localhost/api';
  global.fetch = jest.fn().mockResolvedValue({ ok, status: ok ? 200 : 500, json: async () => ({ rows }) }) as any;
};

test('define o status pela API ou pela lista de adotados', () => {
  expect(getStatus(animal, [])).toBe('disponivel');
  expect(getStatus(animal, [1])).toBe('adotado');
  expect(getStatus({ ...animal, status: 'Adotado' }, [])).toBe('adotado');
  expect(getStatus({ ...animal, status: 'disponivel' }, [1])).toBe('disponivel');
});

test('trata links de foto e de WhatsApp', () => {
  expect(getImageUrl(animal.foto)).toBe('https://drive.google.com/file/d/abc/preview');
  expect(getImageUrl('inválido')).toBe('');
  expect(getWhatsAppUrl('(22) 99999-0000', 'Oi')).toBe('https://wa.me/5522999990000?text=Oi');
});

test('separa disponíveis e adotados', async () => {
  mockApi([animal, { ...animal, animal_id: 2, nome_animal: 'Thor', status: 'adotado' }]);
  render(<App />);
  expect(await screen.findByText('Luna')).toBeInTheDocument();
  expect(screen.queryByText('Thor')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Adotados (1)' }));
  expect(screen.getByText('Thor')).toBeInTheDocument();
  expect(screen.queryByText('Luna')).not.toBeInTheDocument();
});

test('avisa quando a API falha', async () => {
  mockApi([], false);
  render(<App />);
  expect(await screen.findByText(/Não foi possível carregar/)).toBeInTheDocument();
});
