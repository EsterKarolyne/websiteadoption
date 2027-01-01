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

## Como marcar um animal como adotado

1. Veja o código do animal. Ele vem na mensagem do link "Avisar que foi adotado" e no campo `animal_id` da API.
2. Inclua o código em `src/config/adotados.json`, por exemplo `{ "ids": [4, 10] }`.
3. Faça o commit e o push.

Se a API passar a devolver um campo `status` com o valor `adotado` ou `disponivel`, esse campo vale mais que a lista.

## Como ligar o formulário de opinião

Siga `docs/FORMULARIO.md` e cole o link em `formsUrl`, no arquivo `src/config/site.json`. A seção fica escondida enquanto o link está vazio.

## Documentos

- [Plano de gerência de configuração](docs/PLANO_GERENCIA_CONFIGURACAO.md)
- [Formulário de opinião](docs/FORMULARIO.md)
- [Histórico de versões](CHANGELOG.md)
