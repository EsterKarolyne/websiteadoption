import React from 'react';
import './styles.css';
import { AnimalStatus } from '../../utils/animal';

export type FilterValue = AnimalStatus | 'todos';

interface StatusFilterProps {
  value: FilterValue;
  counts: Record<FilterValue, number>;
  onChange: (value: FilterValue) => void;
}

const options: { value: FilterValue; label: string }[] = [
  { value: 'disponivel', label: 'Disponíveis' },
  { value: 'adotado', label: 'Adotados' },
  { value: 'todos', label: 'Todos' },
];

const StatusFilter: React.FC<StatusFilterProps> = ({ value, counts, onChange }) => (
  <div className="status-filter" role="group" aria-label="Filtrar animais por status">
    {options.map((option) => (
      <button
        key={option.value}
        type="button"
        className="status-filter-button"
        aria-pressed={value === option.value}
        onClick={() => onChange(option.value)}
      >
        {option.label} ({counts[option.value]})
      </button>
    ))}
  </div>
);

export default StatusFilter;
