function criarFormulario() {
  var form = FormApp.create('Adote com um Clique: sua opinião');
  form.setDescription('Pesquisa anônima sobre o site Adote com um Clique, feita para um trabalho de extensão da Uninter. Leva cerca de 2 minutos.');
  form.setCollectEmail(false);

  function escolha(titulo, opcoes) {
    form.addMultipleChoiceItem().setTitle(titulo).setChoiceValues(opcoes).setRequired(true);
  }
  function nota(titulo) {
    form.addScaleItem().setTitle(titulo).setBounds(1, 5).setLabels('Muito difícil', 'Muito fácil').setRequired(true);
  }

  escolha('Você mora em Nova Friburgo?', ['Sim, no bairro Olaria', 'Sim, em outro bairro', 'Não']);
  escolha('Você adota ou disponibiliza animais?', ['Quero adotar ou já adotei', 'Tenho animal para doar ou encontrei um', 'Os dois', 'Nenhum']);
  escolha('Onde você usou o site?', ['Celular', 'Computador', 'Tablet']);
  nota('Foi fácil usar o site?');
  nota('Foi fácil ler os textos?');
  escolha('Deu para entender quais animais estão disponíveis e quais já foram adotados?', ['Sim', 'Em parte', 'Não']);
  escolha('Você usaria o site para adotar ou divulgar um animal?', ['Sim', 'Talvez', 'Não']);
  form.addParagraphTextItem().setTitle('O que podemos melhorar?');

  if (form.supportsAdvancedResponderPermissions && form.supportsAdvancedResponderPermissions()) {
    form.setPublished(true);
  }

  Logger.log('Link para responder: ' + form.getPublishedUrl());
  Logger.log('Link para editar: ' + form.getEditUrl());
}
