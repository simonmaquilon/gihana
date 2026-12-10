// Builds one random Science round of 20 questions (lesson 14, the phases of the Moon) from SCI. Pure: no DOM access.
// Its drawing questions use the `fig` values 'moon-new' | 'moon-waxing' | 'moon-full' | 'moon-waning' (see figures.js).
// Every question text is fixed (no random number), so each one can have a pregenerated audio file.
const buildRoundScience = (() => {
  const { S1, S2, phases, riddles, concepts, people } = SCI;
  const YES_NO = ['Sí 👍', 'No 👎'];
  const N = phases.length;
  const NEIGHBORS = phases.flatMap((_, k) => [1, -1].map(step => [k, step]));
  const names = k => [phases[k][0], ...phases.filter((_, j) => j !== k).map(p => p[0])]; // right one first

  const concept = s => ([q, right, ...wrong]) => wrong.length
    ? { s, q, o: [right, ...wrong] }
    : { s, q, o: YES_NO, a: right === 'No' ? 1 : 0, fixed: true, row: true };
  const definition = k => ({ s: S1, q: '¿Qué fase de la Luna se describe así?', big: phases[k][3], o: names(k) });
  const describe = k => ({
    s: S1, q: `¿Cómo es ${phases[k][2]}?`,
    o: [phases[k][3], ...pick(phases.filter((_, j) => j !== k).map(p => p[3]), 2)],
  });
  const drawing = k => ({ s: S1, q: '¿Qué fase de la Luna es esta?', fig: phases[k][1], o: names(k) });
  const riddle = ([q, k]) => ({ s: S1, q, o: names(k) });
  const order = () => ({
    s: S1, t: 'order', q: 'Toca las fases de la Luna en orden, empezando por la Luna nueva.', w: phases.map(p => p[0]), j: ' → ',
  });
  // The phase after (step 1) or before (step -1) phase k, among the 3 other phases.
  const neighbor = ([k, step]) => {
    const right = (k + step + N) % N;
    return {
      s: S1, q: `¿Qué fase viene ${step > 0 ? 'después de' : 'antes de'} ${phases[k][2]}?`,
      o: [phases[right][0], ...phases.filter((_, j) => j !== k && j !== right).map(p => p[0])],
    };
  };

  const build = () => {
    const lesson1 = [
      ...pick(concepts, 3).map(concept(S1)),
      ...pick([0, 1, 2, 3], 2).map(definition),
      ...pick([0, 1, 2, 3], 2).map(describe),
      ...pick([0, 1, 2, 3], 3).map(drawing),
      ...pick(riddles, 2).map(riddle),
      order(),
      ...pick(NEIGHBORS, 2).map(neighbor),
    ];
    const lesson2 = people.map(group => concept(S2)(pick(group, 1)[0]));
    return [...shuffle(lesson1), ...shuffle(lesson2)];
  };

  // Every possible question, for the audio generator (.scripts/audio-texts.mjs). Its options may vary; only the text is read.
  build.fixed = () => [
    ...concepts.map(concept(S1)), ...people.flat().map(concept(S2)),
    ...phases.flatMap((_, k) => [definition(k), describe(k), drawing(k)]),
    ...riddles.map(riddle), order(), ...NEIGHBORS.map(neighbor),
  ];
  return build;
})();
