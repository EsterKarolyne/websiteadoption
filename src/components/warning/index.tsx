import React from 'react';
import './styles.css';

const Warning: React.FC = () => {

    return (
        <section className="safety">
            <h2 className="title">Aviso de Segurança</h2>
            <p>Esteja sempre atento ao seu redor. Aqui estão algumas dicas de segurança:</p>
            <ul>
            <li>Escolha um local público e movimentado para o encontro.</li>
                <li>Informe a alguém de confiança sobre o local e horário do encontro.</li>
                <li>Evite compartilhar informações pessoais, como seu endereço ou detalhes financeiros.</li>
                <li>Fique atento ao comportamento da outra pessoa e confie em seus instintos.</li>
                <li>Se algo parecer suspeito ou desconfortável, não hesite em cancelar o encontro ou ligue 190.</li>
            </ul>
        </section>
    );
};

export default Warning;