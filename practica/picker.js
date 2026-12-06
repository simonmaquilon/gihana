// Builds one random Spanish round of 20 questions from BANK. Pure: no DOM access.
const buildRoundEs = (() => {
  const S1 = '✏️ La oración', S2 = '📡 Medios de comunicación';
  const YES_NO = ['Sí 👍', 'No 👎'];
  const concept = s => ([q, right, ...wrong]) => wrong.length
    ? { s, q, o: [right, ...wrong] }
    : { s, q, o: YES_NO, a: right === 'No' ? 1 : 0, fixed: true, row: true };
  const isSentence = (big, yes) =>
    ({ s: S1, q: '¿Esto es una oración?', big, o: YES_NO, a: yes ? 0 : 1, fixed: true, row: true });
  const tap = ([subject, predicate]) => {
    const part = rnd(2);
    return { s: S1, t: 'tap', q: `Toca el ${part ? 'PREDICADO' : 'SUJETO'} de la oración.`, o: [subject, predicate], a: part };
  };
  const order = ([subject, predicate]) =>
    ({ s: S1, t: 'order', q: 'Toca las palabras en orden para formar la oración.', w: `${subject} ${predicate}`.split(' ') });
  const clue = (medium, clues) =>
    ({ s: S2, q: '¿Qué medio es?', big: clues[rnd(clues.length)], o: BANK.media, a: medium, fixed: true });

  return () => {
    const sentences = shuffle(BANK.sentences);
    const real = 1 + rnd(2); // of the 3 "is it a sentence" questions: 1 or 2 real, the rest fragments
    const lesson1 = [
      ...pick(BANK.concepts1, 3).map(concept(S1)),
      ...sentences.slice(0, real).map(p => isSentence(p.join(' '), true)),
      ...pick(BANK.fragments, 3 - real).map(f => isSentence(f, false)),
      ...sentences.slice(real, real + 3).map(tap),
      ...sentences.slice(real + 3, real + 5).map(order),
    ];
    const lesson2 = [
      ...pick(BANK.concepts2, 5).map(concept(S2)),
      ...BANK.clues.map((c, medium) => clue(medium, c)),
    ];
    return [...shuffle(lesson1), ...shuffle(lesson2)];
  };
})();
