// Mathematics subject, lessons 17 to 19: constant data. math-problems.js and math.js build the questions.
const MATH = {
  S17: '📐 Figuras planas', S18: '🔎 Recolección de datos', S19: '📊 Representación de datos',

  // [name, drawing id of the `fig` question field]; a shape is referred to by its index here.
  shapes: [['Triángulo', 'triangle'], ['Rectángulo', 'rectangle'], ['Cuadrado', 'square'], ['Círculo', 'circle']],

  // [object, index in `shapes`].
  objects: [
    ['una pizza entera', 3], ['un reloj', 3], ['una moneda', 3],
    ['una porción de pizza', 0], ['una señal de peligro', 0],
    ['una puerta', 1], ['un televisor', 1], ['un celular', 1],
    ['un cubo de Rubik visto de frente', 2], ['una ventana cuadrada', 2],
  ],

  // [question, correct option, ...wrong options]. With no wrong options it is a
  // Sí/No question and the second item is the correct answer ('Sí' or 'No').
  concepts17: [
    ['¿Qué figura plana está formada por tres segmentos?', 'El triángulo', 'El círculo', 'El cuadrado'],
    ['Los segmentos de un triángulo se llaman…', 'Lados', 'Vértices', 'Circunferencias'],
    ['Los puntos donde se unen los lados se llaman…', 'Vértices', 'Lados', 'Compases'],
    ['Las figuras de cuatro lados y cuatro vértices se llaman…', 'Cuadriláteros', 'Triángulos', 'Círculos'],
    ['Si las dos parejas de lados opuestos miden igual y son paralelos, el cuadrilátero es un…', 'Rectángulo', 'Triángulo', 'Círculo'],
    ['Si los cuatro lados miden igual y cada pareja de lados opuestos son paralelos, es un…', 'Cuadrado', 'Triángulo', 'Círculo'],
    ['El borde del círculo se llama…', 'Circunferencia', 'Vértice', 'Lado'],
    ['¿Con qué se traza una circunferencia?', 'Con un compás y una regla', 'Con una cuchara', 'Con un zapato'],
    ['¿Qué objeto sirve para dibujar un círculo?', 'Una taza', 'Una puerta', 'Un televisor'],
    ['¿Qué figura plana curva no tiene lados?', 'El círculo', 'El triángulo', 'El rectángulo'],
    ['¿Todos los triángulos tienen tres lados rectos?', 'Sí'],
    ['¿El círculo tiene lados?', 'No'],
    ['¿Un cuadrilátero tiene cuatro vértices?', 'Sí'],
  ],
  concepts18: [
    ['¿Qué son los datos estadísticos?', 'Los datos que se recolectan en una investigación', 'Los dibujos de un cuaderno', 'Las letras del abecedario'],
    ['¿Qué es la observación?', 'Mirar con atención lo que se desea estudiar', 'Preguntar a varias personas', 'Dibujar una figura'],
    ['¿Qué es la entrevista?', 'Preguntar a varias personas sobre algo que se desea estudiar', 'Mirar con atención un dibujo', 'Contar los lados de una figura'],
    ['En una entrevista, ¿se anotan y se ordenan todas las respuestas?', 'Sí'],
  ],
  concepts19: [
    ['¿Para qué sirve una tabla de frecuencias?', 'Para representar y resumir los datos', 'Para dibujar figuras', 'Para cocinar'],
    ['En el conteo, ¿qué representa cada rayita?', 'A un niño (un dato)', 'Un lápiz', 'Un color'],
    ['La frecuencia es…', 'El número de rayitas', 'El nombre de un niño', 'Un dibujo'],
    ['¿Una tabla de frecuencias sirve para datos de una observación?', 'Sí'],
  ],

  // Characteristics studied with observation, and only with interview.
  observed: [
    'El color del cabello de un grupo de amigos', 'El color de ojos de un grupo de niños',
    'La cantidad de aves en un zoológico', 'El color de flor que más hay en un jardín',
    'El color de los vehículos que pasan por una calle', 'El tipo de productos del kiosko escolar',
    'El color de vestido de un grupo de bailarinas', 'La cantidad de pañuelos que usa cada bailarín',
  ],
  interviewed: [
    'El animal preferido de un grupo de niños', 'El cantante favorito',
    'La cantidad de hijos de varias familias', 'La edad exacta de las maestras',
    'La comida típica favorita de un grupo de turistas', 'La música típica favorita',
    'El traje típico preferido', 'El mes de cumpleaños',
  ],
  // [what to find out, question to ask].
  surveys: [
    ['cuántos hermanos tienen tus amigos', '¿Cuántos hermanos tienes?'],
    ['en qué mes cumplen años tus amigos', '¿En qué mes cumples años?'],
    ['cuál es el deporte favorito de tus amigos', '¿Cuál es tu deporte favorito?'],
    ['cuál es la asignatura preferida de tus amigos', '¿Cuál es tu asignatura preferida?'],
  ],

  // Tables of 4 rows, shown with numbers (lesson 18) or tally marks (lesson 19).
  // t: title, r: row labels, most/least/total: the question for each kind.
  tables: [
    { t: 'Deporte favorito', r: ['Fútbol', 'Béisbol', 'Baloncesto', 'Natación'],
      most: '¿Cuál deporte eligieron más niños?', least: '¿Cuál deporte eligieron menos niños?', total: '¿Cuántos niños respondieron en total?' },
    { t: 'Asignatura preferida', r: ['Español', 'Matemáticas', 'Ciencias', 'Inglés'],
      most: '¿Cuál asignatura eligieron más niños?', least: '¿Cuál asignatura eligieron menos niños?', total: '¿Cuántos niños respondieron en total?' },
    { t: 'Mascotas', r: ['Perro', 'Gato', 'Pez', 'Tortuga'],
      most: '¿Cuál mascota tienen más niños?', least: '¿Cuál mascota tienen menos niños?', total: '¿Cuántos niños hay en total?' },
    { t: 'Color de camisa', r: ['Azul', 'Roja', 'Verde', 'Blanca'],
      most: '¿Cuál color llevan más niños?', least: '¿Cuál color llevan menos niños?', total: '¿Cuántos niños hay en total?' },
  ],
  // Frequency tables of the book page 192. max: top frequency, kinds: questions to draw from.
  // diff has {a} and {b} for the two row labels (the first row has the larger frequency).
  freq: [
    { t: 'Refrescos vendidos', r: ['Naranja', 'Piña', 'Fresa'], max: 15, kinds: ['most', 'least', 'total'],
      most: '¿Cuál sabor fue el más vendido?', least: '¿Cuál sabor fue el menos vendido?', total: '¿Cuántos refrescos se vendieron en total?' },
    { t: 'Cantidad de fotos', r: ['Paisajes', 'Animales', 'Plantas', 'Personas'], max: 9, kinds: ['most', 'diff', 'total'],
      most: '¿De cuál tipo se tomaron más fotos?', total: '¿Cuántas fotos se tomaron en total?',
      diff: '¿Cuántas fotos más de {a} que de {b} se tomaron?' },
  ],

  provinces: ['Panamá', 'Colón', 'Chiriquí', 'Coclé', 'Herrera', 'Veraguas', 'Los Santos', 'Darién'],
};
