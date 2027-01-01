# Plano de gerência de configuração

Projeto: Adote com um Clique. Responsável: Ester Karolyne Soares Verly.
Repositório: https://github.com/EsterKarolyne/websiteadoption

## 1. Objetivo

Definir o que é controlado no projeto, como cada mudança é pedida, feita, conferida e registrada, e qual é a baseline de requisitos da versão 1.1.0.

## 2. Papéis

O projeto é individual. A autora pede, avalia, desenvolve, confere e publica as mudanças. Os moradores sugerem mudanças pelo Google Forms.

## 3. Itens de configuração

| Código | Item | Onde fica |
|---|---|---|
| IC-01 | Código-fonte do site | `src/` |
| IC-02 | Página base, imagens e ícones | `public/` |
| IC-03 | Dependências e versão | `package.json`, `package-lock.json` |
| IC-04 | Parâmetros do site e lista de adotados | `src/config/` |
| IC-05 | Testes automáticos | `src/App.test.tsx` |
| IC-06 | Requisitos e este plano | `docs/` |
| IC-07 | Histórico de versões | Commits no GitHub |

A API fica fora deste repositório e é tratada como dependência externa.

## 4. Versões e baselines

- Formato MAIOR.MENOR.CORREÇÃO. Função nova aumenta MENOR. Conserto aumenta CORREÇÃO. Mudança incompatível aumenta MAIOR.
- Cada baseline recebe uma tag no GitHub.

| Baseline | Tag | Conteúdo |
|---|---|---|
| Inicial | `v1.0.0` | Site já publicado, commit `851af38` |
| Evolução | `v1.1.0` | Melhorias SM-01 a SM-04, SM-06 e SM-07 e requisitos da seção 6 |

## 5. Controle de mudanças

1. Registrar a solicitação de mudança (SM) com motivo e requisito afetado.
2. Avaliar o impacto e decidir se entra na versão.
3. Alterar o código.
4. Conferir com `npm test`, `npm run build` e uso no celular.
5. Fazer o commit com prefixo `feat`, `fix`, `docs` ou `test` e uma descrição curta da mudança.
6. Atualizar a versão no `package.json`, criar a tag e enviar ao GitHub.

| SM | Mudança | Motivo | Requisitos |
|---|---|---|---|
| SM-01 | Status do animal e filtro | O site não mostrava quem já foi adotado | RF03, RF04, RF06 |
| SM-02 | Leitura, uso no celular e WhatsApp | Letras pequenas, pouco contraste e texto em movimento | RF05, RNF01, RNF02, RNF03 |
| SM-03 | Opinião pelo Google Forms | Não havia retorno da comunidade | RF07 |
| SM-04 | Avisos e tratamento de erros | O cadastro informava sucesso mesmo com falha | RF02, RNF04 |
| SM-05 | Imagens menores (adiada para a próxima versão) | As fotos de fundo somam 4,7 MB | RNF05 |
| SM-06 | Testes e documentação | O teste era o do modelo do React e faltava plano | RNF06 |
| SM-07 | Visual modernizado, com a identidade original | Seções com estilos diferentes e capa sem botões de ação | RNF08 |

Para desfazer uma versão, usar `git revert` no commit da mudança e publicar uma versão de correção.

## 6. Baseline de requisitos da versão 1.1.0

### Funcionais

| Código | Requisito | Situação |
|---|---|---|
| RF01 | Listar os animais com foto, sexo, detalhes, endereço e contato | Mantido |
| RF02 | Cadastrar animal com foto e informar se o envio deu certo ou falhou | Alterado |
| RF03 | Mostrar o status disponível ou adotado em cada animal | Novo |
| RF04 | Filtrar a lista por disponíveis, adotados e todos, com contagem | Novo |
| RF05 | Abrir conversa no WhatsApp com o responsável | Novo |
| RF06 | Permitir avisar que o animal foi adotado | Novo |
| RF07 | Levar ao formulário de opinião no Google Forms | Novo |
| RF08 | Mostrar depoimentos e dicas de segurança | Mantido |

### Não funcionais

| Código | Requisito | Situação |
|---|---|---|
| RNF01 | Funcionar sem rolagem lateral em telas a partir de 360 px | Alterado |
| RNF02 | Usar texto de pelo menos 15 px no celular e botões e campos com 44 px ou mais | Novo |
| RNF03 | Destacar o foco do teclado e respeitar a opção de reduzir movimento | Novo |
| RNF04 | Avisar o usuário quando a API falhar, sem perder o que foi digitado | Novo |
| RNF05 | Manter as três fotos de fundo abaixo de 1 MB no total | Próxima versão |
| RNF06 | Ter testes automáticos do status, do filtro e da falha da API | Novo |
| RNF07 | Ocultar endereço, responsável e contato no cartão do animal adotado | Novo |
| RNF08 | Usar os mesmos títulos, botões e cores em todas as seções | Novo |

## 7. Auditoria

Antes de criar a tag, conferir se cada mudança está em um commit, se a tag e o `package.json` trazem a mesma versão e se os requisitos da seção 6 foram testados.
