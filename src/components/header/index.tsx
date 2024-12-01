import React from 'react';
import './styles.css'
export const Header: React.FC = () => {
  return (
    <header>
      <nav>
        <ul>
          <li><a href="/#">Adoção com um click!</a></li>
          <li><a href="/#">Cadastre um animalzinho</a></li>
          <li><a href="/#">Depoimentos</a></li>
          <li><a href="/#">Animais disponíveis para adoção</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;