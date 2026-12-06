const MEDIA = ['📰 Periódico', '📻 Radio', '📺 Televisión', '🌐 Internet'];
const S1 = '✏️ La oración', S2 = '📡 Medios de comunicación';

// t: 'choice' (options, default), 'tap' (tap one part of the sentence), 'order' (put the words in order)
// a: index of the correct option (default 0). fixed: keep the option order.
const Q = [
  { s: S1, q: '¿Qué es una oración?', o: ['Un grupo de palabras con sentido completo que tiene un verbo', 'Una sola letra', 'Un dibujo con muchos colores'] },
  { s: S1, q: 'La oración empieza con…', o: ['Mayúscula', 'Minúscula', 'Un número'] },
  { s: S1, q: 'La oración termina con…', o: ['Punto', 'Coma', 'Nada'] },
  { s: S1, q: '¿Cuáles son las dos partes de la oración?', o: ['Sujeto y predicado', 'Mayúscula y punto', 'Radio y televisión'] },
  { s: S1, q: 'El sujeto es…', o: ['La persona, el animal o el objeto de quien se dice algo', 'Lo que se dice del sujeto', 'El punto final'] },
  { s: S1, q: '¿Esto es una oración?', big: 'Los amigos juegan juntos.', o: ['Sí 👍', 'No 👎'], fixed: true, row: true },
  { s: S1, q: '¿Esto es una oración?', big: '¡Feliz cumpleaños!', o: ['Sí 👍', 'No 👎'], a: 1, fixed: true, row: true },
  { s: S1, q: '¿Esto es una oración?', big: 'El gato duerme en la cama.', o: ['Sí 👍', 'No 👎'], fixed: true, row: true },
  { s: S1, q: '¿Esto es una oración?', big: 'La casa azul', o: ['Sí 👍', 'No 👎'], a: 1, fixed: true, row: true },
  { s: S1, t: 'tap', q: 'Toca el SUJETO de la oración.', o: ['El perico', 'come semillas.'] },
  { s: S1, t: 'tap', q: 'Toca el PREDICADO de la oración.', o: ['Maite y Daniel', 'leen un cuento.'], a: 1 },
  { s: S1, t: 'tap', q: 'Toca el SUJETO de la oración.', o: ['Los niños', 'cantan en el coro.'] },
  { s: S1, t: 'tap', q: 'Toca el PREDICADO de la oración.', o: ['Emma', 'cuida a su hermanita.'], a: 1 },
  { s: S1, t: 'tap', q: 'Toca el SUJETO de la oración.', o: ['Mi abuela', 'prepara una sopa.'] },
  { s: S1, t: 'order', q: 'Toca las palabras en orden para formar la oración.', w: ['Luis', 'come', 'una', 'manzana.'] },
  { s: S1, t: 'order', q: 'Toca las palabras en orden para formar la oración.', w: ['Emma', 'cuida', 'a', 'su', 'hermanita.'] },
  { s: S1, t: 'order', q: 'Toca las palabras en orden para formar la oración.', w: ['Los', 'niños', 'cantan', 'en', 'el', 'coro.'] },
  { s: S2, q: 'Los medios de comunicación de masas permiten transmitir un mensaje a…', o: ['Muchas personas al mismo tiempo', 'Una sola persona', 'Nadie'] },
  { s: S2, q: '¿Para qué sirven los medios de comunicación?', o: ['Para informar, divertir y aprender', 'Para dormir', 'Para cocinar'] },
  { s: S2, q: '¿Qué medio es?', big: 'Publicación impresa en papel que contiene noticias y anuncios.', o: MEDIA, a: 0, fixed: true },
  { s: S2, q: '¿Qué medio es?', big: 'Transmite sonidos, como música y voces.', o: MEDIA, a: 1, fixed: true },
  { s: S2, q: '¿Qué medio es?', big: 'Transmite imágenes en movimiento y sonidos.', o: MEDIA, a: 2, fixed: true },
  { s: S2, q: '¿Qué medio es?', big: 'Red global que permite el intercambio de información.', o: MEDIA, a: 3, fixed: true },
  { s: S2, q: 'Hoy el periódico también suele tener una versión…', o: ['Digital', 'De madera', 'De plastilina'] },
  { s: S2, q: '¿Debes publicar en Internet tu dirección o tu número de teléfono?', o: ['Sí 👍', 'No 👎'], a: 1, fixed: true, row: true },
  { s: S2, q: 'Si alguien en Internet te pide tus datos personales, ¿qué haces?', o: ['Le aviso a mi docente o a un adulto responsable', 'Le doy mis datos', 'No le digo a nadie'] },
];
