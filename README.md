# Adote com um Clique

Site que aproxima quem encontrou ou quer doar um animal de quem quer adotar. Atividade Extensionista III da Uninter, aplicada no bairro Olaria, em Nova Friburgo (RJ).

## O que o site faz

- Lista os animais com foto, detalhes e status (disponível ou adotado).
- Filtra a lista por status.
- Abre uma conversa no WhatsApp com o responsável.
- Recebe o cadastro de novos animais.
- Leva ao formulário de opinião no Google Forms.

## Como rodar

```bash
npm install
npm start
```

O site abre em http://localhost:3000. A variável `REACT_APP_API_URL`, no arquivo `.env`, guarda o endereço da API.

```bash
npm test
npm run build
```

## Documentos

- [Plano de gerência de configuração](docs/PLANO_GERENCIA_CONFIGURACAO.md)
- [Formulário de opinião](docs/FORMULARIO.md)
