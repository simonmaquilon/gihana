// Subject registry: home texts, UI strings, speech language and round builder.
// ui.msgs are the grade messages for 4.5+, 4+, 3+ and below 3.
const SUBJECTS = [
  {
    name: 'Español', speech: 'es-MX', build: buildRoundEs,
    docTitle: 'Práctica: La oración y los medios de comunicación',
    title: '🌟 ¡A practicar! 🌟',
    sub: 'La oración y los medios de comunicación',
    intro: 'Cada vez habrá preguntas distintas. Al contestar verás si acertaste, y al final tendrás tu nota del 1 al 5.',
    ui: {
      start: '¡Empezar! 🚀', listen: 'Escuchar la pregunta', next: 'Siguiente ➡️', seeGrade: 'Ver mi nota 🏆',
      counter: (n, t) => `Pregunta ${n} de ${t}`, right: '✅ ¡Muy bien!', wrong: '❌ Era: ',
      gradeIs: 'Tu nota es', correct: (n, t) => `Respuestas correctas: ${n} de ${t}`,
      msgs: ['¡Excelente! Eres una campeona 🏆', '¡Muy buen trabajo! 🎉', '¡Bien! Puedes mejorar un poquito más 💪', 'Vamos a repasar y a intentarlo otra vez 📚'],
      review: 'Para repasar:', retry: 'Intentar de nuevo 🔄',
    },
  },
  {
    name: 'English', speech: 'en-US', build: buildRoundEn,
    docTitle: 'Practice: Working with sounds: oo',
    title: "🌟 Let's practice! 🌟",
    sub: 'Working with sounds: oo',
    intro: 'The questions are different every time. After each answer you will see if you got it right, and at the end you will get your grade from 1 to 5.',
    ui: {
      start: "Let's start! 🚀", listen: 'Listen to the question', next: 'Next ➡️', seeGrade: 'See my grade 🏆',
      counter: (n, t) => `Question ${n} of ${t}`, right: '✅ Well done!', wrong: '❌ It was: ',
      gradeIs: 'Your grade is', correct: (n, t) => `Correct answers: ${n} of ${t}`,
      msgs: ['Excellent! You are a champion 🏆', 'Very good work! 🎉', 'Good! You can improve a little more 💪', "Let's review and try again 📚"],
      review: 'To review:', retry: 'Try again 🔄',
    },
  },
  {
    name: 'Matemáticas', speech: 'es-MX', build: buildRoundMath,
    docTitle: 'Práctica: Figuras planas y datos',
    title: '🌟 ¡A practicar! 🌟',
    sub: 'Figuras planas y datos',
    intro: 'Cada vez habrá preguntas distintas. Al contestar verás si acertaste, y al final tendrás tu nota del 1 al 5.',
    ui: {
      start: '¡Empezar! 🚀', listen: 'Escuchar la pregunta', next: 'Siguiente ➡️', seeGrade: 'Ver mi nota 🏆',
      counter: (n, t) => `Pregunta ${n} de ${t}`, right: '✅ ¡Muy bien!', wrong: '❌ Era: ',
      gradeIs: 'Tu nota es', correct: (n, t) => `Respuestas correctas: ${n} de ${t}`,
      msgs: ['¡Excelente! Eres una campeona 🏆', '¡Muy buen trabajo! 🎉', '¡Bien! Puedes mejorar un poquito más 💪', 'Vamos a repasar y a intentarlo otra vez 📚'],
      review: 'Para repasar:', retry: 'Intentar de nuevo 🔄',
    },
  },
  {
    name: 'Ciencias', speech: 'es-MX', build: buildRoundScience,
    docTitle: 'Práctica: Fases de la Luna',
    title: '🌟 ¡A practicar! 🌟',
    sub: 'Fases de la Luna',
    intro: 'Cada vez habrá preguntas distintas. Al contestar verás si acertaste, y al final tendrás tu nota del 1 al 5.',
    ui: {
      start: '¡Empezar! 🚀', listen: 'Escuchar la pregunta', next: 'Siguiente ➡️', seeGrade: 'Ver mi nota 🏆',
      counter: (n, t) => `Pregunta ${n} de ${t}`, right: '✅ ¡Muy bien!', wrong: '❌ Era: ',
      gradeIs: 'Tu nota es', correct: (n, t) => `Respuestas correctas: ${n} de ${t}`,
      msgs: ['¡Excelente! Eres una campeona 🏆', '¡Muy buen trabajo! 🎉', '¡Bien! Puedes mejorar un poquito más 💪', 'Vamos a repasar y a intentarlo otra vez 📚'],
      review: 'Para repasar:', retry: 'Intentar de nuevo 🔄',
    },
  },
];
