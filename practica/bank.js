// Question bank. Compact data only; picker.js turns it into question objects.
const BANK = {
  media: ['📰 Periódico', '📻 Radio', '📺 Televisión', '🌐 Internet'],

  // [subject, predicate]: feed the "is it a sentence", tap and order types.
  sentences: [
    ['El perico', 'come semillas.'], ['Maite y Daniel', 'leen un cuento.'],
    ['Los niños', 'cantan en el coro.'], ['Emma', 'cuida a su hermanita.'],
    ['Mi abuela', 'prepara una sopa.'], ['Luis', 'come una manzana.'],
    ['Los amigos', 'juegan juntos.'], ['El gato', 'duerme en la cama.'],
    ['La maestra', 'escribe una carta.'], ['Mi mamá', 'cocina arroz.'],
    ['El perro', 'ladra fuerte.'], ['Los pájaros', 'vuelan alto.'],
    ['Ana', 'pinta un dibujo.'], ['Mi papá', 'lee el periódico.'],
    ['Mi prima', 'salta la cuerda.'], ['Las flores', 'huelen bonito.'],
    ['El sol', 'brilla mucho.'], ['Mis primos', 'juegan con la pelota.'],
    ['Sofía', 'toma leche.'], ['La vaca', 'come pasto.'],
    ['Los peces', 'nadan en el mar.'], ['Pedro', 'monta su bicicleta.'],
    ['Mi hermano', 'dibuja una casa.'], ['Las abejas', 'hacen miel.'],
    ['Carla', 'ayuda a su mamá.'], ['El bebé', 'duerme tranquilo.'],
  ],

  // Phrases that are not sentences (no verb or no complete sense).
  fragments: [
    'La casa azul', '¡Feliz cumpleaños!', 'Buenos días', 'El perro grande',
    'Mi mamá y mi papá', 'Un día de sol', 'Las flores rojas', 'Muchas gracias',
    'Una manzana roja', 'Mi libro nuevo', 'El cielo azul',
  ],

  // [question, correct option, ...wrong options]. With no wrong options it is a
  // Sí/No question and the second item is the correct answer ('Sí' or 'No').
  concepts1: [
    ['¿Qué es una oración?', 'Un grupo de palabras con sentido completo que tiene un verbo', 'Una sola letra', 'Un dibujo con muchos colores'],
    ['La oración empieza con…', 'Mayúscula', 'Minúscula', 'Un número'],
    ['La oración termina con…', 'Punto', 'Coma', 'Nada'],
    ['¿Cuáles son las dos partes de la oración?', 'Sujeto y predicado', 'Radio y televisión', 'Letras y números'],
    ['El sujeto es…', 'La persona, el animal o el objeto de quien se dice algo', 'El punto final', 'Una letra del abecedario'],
    ['El predicado es…', 'Lo que se dice del sujeto', 'Un dibujo', 'Un número'],
    ['Una oración siempre tiene un…', 'Verbo', 'Dibujo', 'Número'],
    ['Una oración es un grupo de palabras con…', 'Sentido completo', 'Muchos colores', 'Una sola letra'],
  ],
  concepts2: [
    ['Los medios de comunicación de masas permiten transmitir un mensaje a…', 'Muchas personas al mismo tiempo', 'Una sola persona', 'Nadie'],
    ['¿Para qué sirven los medios de comunicación?', 'Para informar, divertir y aprender', 'Para dormir', 'Para cocinar'],
    ['Hoy el periódico también suele tener una versión…', 'Digital', 'De madera', 'De plastilina'],
    ['¿Cuál de estos es un medio de comunicación?', 'La televisión', 'Una cuchara', 'Un zapato'],
    ['La radio, la televisión, el periódico e Internet son…', 'Medios de comunicación', 'Juguetes', 'Frutas'],
    ['¿Qué permite transmitir un medio de comunicación de masas?', 'Un mensaje', 'Una silla', 'Una mesa'],
    ['Si alguien en Internet te pide tus datos personales, ¿qué haces?', 'Le aviso a mi docente o a un adulto responsable', 'Le doy mis datos', 'No le digo a nadie'],
    ['¿Debes publicar en Internet tu dirección o tu número de teléfono?', 'No'],
    ['¿Debes publicar en Internet tu nombre completo?', 'No'],
    ['¿Debes publicar en Internet información sobre tu escuela?', 'No'],
    ['¿Un periódico es un medio de comunicación?', 'Sí'],
  ],

  // Three clues per medium, in the same order as `media`. Each fits one medium only.
  clues: [
    ['Publicación impresa en papel que contiene noticias y anuncios.', 'Lo lees en hojas de papel y trae noticias.', 'Transmite palabras e imágenes impresas en papel.'],
    ['Solo se escucha: transmite música y locuciones (voces), sin imágenes.', 'Con este medio escuchas música y voces, pero no ves imágenes.', 'Transmite solo sonidos, como música y voces de locutores.'],
    ['Transmite imágenes en movimiento y sonidos, y sus programas se ven en una pantalla.', 'Es el medio de los programas con imágenes en movimiento y sonidos, como los dibujos animados.', 'En casa lo ves en un aparato con pantalla grande: imágenes en movimiento y sonidos.'],
    ['Red global que permite el intercambio de información.', 'Con este medio encuentras textos, imágenes, videos y sonidos de todo el mundo.', 'Es una red global donde no debes publicar tus datos personales.'],
  ],
};
