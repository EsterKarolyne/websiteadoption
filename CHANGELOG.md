# Histórico de versões

O projeto usa versionamento semântico (MAIOR.MENOR.CORREÇÃO).

## 1.1.0

### Adicionado
- Status do animal (disponível ou adotado) no cartão e filtro com contagem (SM-01).
- Link "Avisar que foi adotado", que envia o código do animal por WhatsApp (SM-01).
- Botão para conversar com o responsável no WhatsApp (SM-02).
- Seção de opinião com link para o Google Forms (SM-03).
- Avisos de carregamento, de lista vazia e de falha na lista, com opção de tentar de novo (SM-04).
- Plano de gerência de configuração, este histórico e README em português (SM-06).

### Alterado
- Textos maiores e com mais contraste, botões e campos com pelo menos 44 px de altura e formulário em uma coluna no celular (SM-02).
- Depoimentos parados, no lugar da animação que dificultava a leitura (SM-02).
- Nome do site padronizado como "Adote com um Clique" e idioma da página definido como português (SM-02).
- Visual modernizado, com as mesmas cores, fontes, fotos e ordem das seções: capa com botões, menu fixo no computador, cartões, formulário e títulos com um só estilo (SM-07).

### Corrigido
- O cadastro mostrava "enviado com sucesso" mesmo quando a API devolvia erro (SM-04).
- Um link de foto inválido derrubava a página inteira (SM-04).
- Erros de digitação no banner (SM-02).
- Teste automático do modelo do React, que não correspondia ao site (SM-06).

### Protegido
- Endereço, responsável e contato deixam de aparecer no cartão do animal adotado (SM-01).

## 1.0.0

Versão já publicada, no commit `851af38`. Lista de animais, cadastro com foto, depoimentos e aviso de segurança.
