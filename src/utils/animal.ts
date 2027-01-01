import adotados from '../config/adotados.json';
import site from '../config/site.json';

export type AnimalStatus = 'disponivel' | 'adotado';

export interface IAnimal {
  animal_id: number;
  nome_responsavel: string;
  bairro: string;
  cidade: string;
  numero: string;
  rua: string;
  foto: string;
  sexo_animal_check: string;
  nome_animal: string;
  message: string;
  contato_responsavel: string;
  status?: string;
}

const idsAdotados = adotados.ids as number[];

// Se a API passar a devolver o campo "status", ele tem prioridade.
// Enquanto isso, vale a lista de códigos em src/config/adotados.json.
export const getStatus = (animal: IAnimal, ids: number[] = idsAdotados): AnimalStatus => {
  if (animal.status) {
    return animal.status.trim().toLowerCase() === 'adotado' ? 'adotado' : 'disponivel';
  }
  return ids.includes(Number(animal.animal_id)) ? 'adotado' : 'disponivel';
};

// Converte o link do Google Drive para o formato de visualização.
export const getImageUrl = (url: string): string => {
  try {
    const imageId = new URL(url).searchParams.get('id');
    return imageId ? `https://drive.google.com/file/d/${imageId}/preview` : url;
  } catch {
    return '';
  }
};

// Telefones com DDD (10 ou 11 dígitos) recebem o código do Brasil.
export const getWhatsAppUrl = (phone: string, text: string): string => {
  const digits = String(phone).replace(/\D/g, '');
  const number = digits.length <= 11 ? `55${digits}` : digits;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
};

export const getAdoptionReportUrl = (id: number, name: string): string =>
  getWhatsAppUrl(site.whatsapp, `Olá! O animal ${name} (código ${id}) foi adotado. Podem atualizar o site?`);
