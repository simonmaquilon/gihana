// Science subject, lesson 14 "Fases de la Luna": constant data. science.js builds the questions.
// Texts of the definitions, riddles and facts are those of the 2nd grade book.
const SCI = {
  S1: '🌙 Fases de la Luna', S2: '🌊 La Luna y las personas',

  // In cycle order, from the new Moon: [name, drawing id of the `fig` question field, how a question
  // refers to it, definition]. A phase is referred to by its index here.
  phases: [
    ['Luna nueva', 'moon-new', 'la Luna nueva', 'La cara de la Luna visible desde la Tierra no está iluminada; por eso, no se puede ver.'],
    ['Creciente', 'moon-waxing', 'la fase Creciente', 'La parte visible iluminada es cada día mayor.'],
    ['Luna llena', 'moon-full', 'la Luna llena', 'El Sol ilumina toda la cara de la Luna que es visible desde la Tierra.'],
    ['Menguante', 'moon-waning', 'la fase Menguante', 'La parte visible iluminada disminuye día a día.'],
  ],

  // [riddle, index in `phases` of its answer].
  riddles: [
    ['Negra y sin brillo, nada se ve, ¿qué fase lunar crees que es?', 0],
    ['De la nada a la mitad al todo va, ¿qué fase lunar será?', 1],
    ['Redonda y brillante, en el cielo está, ¿qué fase lunar será?', 2],
    ['De la mitad a nada volverá, ¿qué fase lunar será?', 3],
  ],

  // [question, correct option, ...wrong options]. With no wrong options it is a
  // Sí/No question and the second item is the correct answer ('Sí' or 'No').
  concepts: [
    ['¿Cómo se llaman los cambios en la iluminación de la cara de la Luna?', 'Fases de la Luna', 'Mareas', 'Días de la semana'],
    ['¿Qué son las fases de la Luna?', 'Los cambios en la parte iluminada de su cara que vemos desde la Tierra', 'Los colores de las estrellas', 'Los viajes de los pescadores'],
    ['Desde la Tierra vemos una parte de la cara iluminada de la Luna. ¿Cómo es esa parte?', 'A veces más grande y a veces más pequeña', 'Siempre del mismo tamaño', 'Siempre de color azul'],
    ['¿Alrededor de qué se mueve la Luna?', 'Alrededor de la Tierra', 'Alrededor de Marte', 'Alrededor de una nube'],
    ['¿Quién ilumina la cara de la Luna?', 'El Sol', 'El mar', 'Las nubes'],
    ['¿Las fases lunares son cambios en la iluminación de la cara de la Luna?', 'Sí'],
    ['¿La Luna se mueve alrededor de la Tierra?', 'Sí'],
    ['¿En la Luna nueva se puede ver la cara de la Luna?', 'No'],
    ['¿En la Luna llena el Sol ilumina toda la cara visible de la Luna?', 'Sí'],
    ['¿Vemos siempre la misma parte iluminada de la Luna?', 'No'],
  ],

  // Groups of questions about the Moon and people; a round draws one question from each group.
  people: [
    [ // tides
      ['¿Qué produce, en gran parte, las mareas?', 'La Luna, que atrae el agua del mar', 'La lluvia', 'Los peces'],
      ['¿Qué provoca la Luna en el nivel del agua del mar?', 'Que suba o baje', 'Que se congele', 'Que cambie de color'],
      ['¿La Luna atrae el agua del mar?', 'Sí'],
      ['¿Las mareas dejan siempre igual el nivel del mar?', 'No'],
    ],
    [ // fishers
      ['¿Para qué necesitan los pescadores conocer las mareas?', 'Para organizar sus viajes', 'Para sembrar semillas', 'Para pintar sus botes'],
      ['¿Quiénes necesitan conocer las mareas para organizar sus viajes?', 'Los pescadores', 'Los carteros', 'Los panaderos'],
      ['¿Los pescadores necesitan conocer las mareas?', 'Sí'],
    ],
    [ // farmers and gardeners
      ['¿Para qué toman en cuenta las fases lunares los agricultores y los jardineros?', 'Para sembrar y podar', 'Para organizar viajes por el mar', 'Para cocinar'],
      ['¿Quiénes toman en cuenta las fases lunares para sembrar y podar?', 'Los agricultores y los jardineros', 'Los pescadores', 'Los bomberos'],
      ['¿Los agricultores y los jardineros toman en cuenta las fases lunares?', 'Sí'],
    ],
    [ // guide for navigation and space exploration
      ['¿Para qué ha sido la Luna una guía desde hace muchísimo tiempo?', 'Para la navegación y la exploración espacial', 'Para cocinar', 'Para dibujar'],
      ['¿La Luna ha sido una guía para la navegación y la exploración espacial?', 'Sí'],
    ],
    [ // book activity 13
      ['¿Por qué es importante para los pescadores y los agricultores conocer las fases lunares?',
        'Los pescadores organizan sus viajes según las mareas y los agricultores siembran y podan según las fases',
        'Los pescadores siembran y podan, y los agricultores organizan sus viajes por el mar',
        'Los pescadores pintan sus botes y los agricultores cocinan, según las fases'],
    ],
  ],
};
