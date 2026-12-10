// Builds one random Mathematics round of 20 questions (lessons 17 to 19) from MATH. Pure: no DOM access.
// Question fields this subject adds to the common ones (both drawn by figures.js, shown above the options):
//   fig:   'triangle' | 'rectangle' | 'square' | 'circle', a drawing of that shape; science.js also uses
//          'moon-new' | 'moon-waxing' | 'moon-full' | 'moon-waning', the Moon as in each phase (figures.js).
//   table: [[label, value], ...], the rows of a table; value is a number or a string of tally marks.
const buildRoundMath = (() => {
  const { S17, S18, S19, shapes } = MATH;
  const { options, numeric, p17, p18 } = MATH_PROBLEMS;
  const YES_NO = ['Sí 👍', 'No 👎'];
  const METHODS = ['Con observación 👀', 'Solo con entrevista 🗣️'];
  const ITEMS = [...MATH.observed.map(x => [x, 0]), ...MATH.interviewed.map(x => [x, 1])];
  const FREQ = MATH.freq.flatMap(ctx => ctx.kinds.map(kind => [ctx, kind]));
  const one = arr => pick(arr, 1)[0];
  const names = k => [shapes[k][0], ...shapes.filter((_, j) => j !== k).map(x => x[0])]; // right one first

  const concept = s => ([q, right, ...wrong]) => wrong.length
    ? { s, q, o: [right, ...wrong] }
    : { s, q, o: YES_NO, a: right === 'No' ? 1 : 0, fixed: true, row: true };
  const drawing = k => ({ s: S17, q: '¿Qué figura es esta?', fig: shapes[k][1], o: names(k) });
  const object = ([thing, k]) => ({ s: S17, q: `¿Qué figura parece ${thing}?`, o: names(k) });
  const solid = () => ({ s: S17, q: '¿En cuál cuerpo se ve un círculo?', o: [one(['Cono', 'Cilindro']), 'Pirámide', 'Prisma'] });
  const classify = ([item, k]) => ({ s: S18, q: '¿Cómo se estudia esto?', big: item, o: METHODS, a: k, fixed: true, row: true });
  const surveyQ = ([what, ask], rest) =>
    ({ s: S18, q: `Quieres saber ${what}. ¿Qué les preguntas?`, o: [ask, ...rest.slice(0, 2).map(x => x[1])] });
  const survey = () => {
    const [first, ...rest] = shuffle(MATH.surveys);
    return surveyQ(first, rest);
  };

  // Table question of the given kind: 'most', 'least', 'total', 'freq' or 'diff'. Frequencies are all different.
  const tableQ = (s, ctx, kind, tally) => {
    const v = pick(Array.from({ length: tally ? 9 : ctx.max ?? 12 }, (_, k) => k + 1), ctx.r.length);
    const [a, b] = pick(v.map((_, j) => j), 2).sort((x, y) => v[y] - v[x]); // v[a] > v[b]
    const k = rnd(v.length);
    const lower = j => ctx.r[j].toLowerCase();
    const ask = {
      most: [ctx.most, ctx.r[v.indexOf(Math.max(...v))]],
      least: [ctx.least, ctx.r[v.indexOf(Math.min(...v))]],
      total: [ctx.total, v.reduce((x, y) => x + y, 0)],
      freq: [`¿Cuál es la frecuencia de ${ctx.r[k]}?`, v[k]],
      diff: [String(ctx.diff).replace('{a}', lower(a)).replace('{b}', lower(b)), v[a] - v[b]],
    };
    const [q, right] = ask[kind];
    return {
      s, q, big: ctx.t,
      table: ctx.r.map((label, j) => [label, tally ? '|'.repeat(v[j]).split('').join(' ') : v[j]]),
      say: `${q} ${ctx.t}. ${ctx.r.map((label, j) => `${label}: ${v[j]}`).join('. ')}.`,
      o: typeof right === 'number' ? options(right) : [right, ...ctx.r.filter(label => label !== right)],
    };
  };

  const build = () => {
    const [plain, tallyA, tallyB] = pick(MATH.tables, 3);
    const [kindA, kindB] = pick(['freq', 'most', 'total'], 2);
    const lesson17 = [
      ...pick(MATH.concepts17, 2).map(concept(S17)),
      ...pick([0, 1, 2, 3], 2).map(drawing),
      ...pick(MATH.objects, 2).map(object),
      solid(),
      ...pick(p17, 2).map(make => make()),
    ];
    const lesson18 = [
      concept(S18)(one(MATH.concepts18)),
      ...pick(ITEMS, 2).map(classify),
      survey(),
      tableQ(S18, plain, one(['most', 'least', 'total'])),
      one(p18)(),
    ];
    const lesson19 = [
      concept(S19)(one(MATH.concepts19)),
      tableQ(S19, tallyA, kindA, true),
      tableQ(S19, tallyB, kindB, true),
      ...pick(FREQ, 2).map(([ctx, kind]) => tableQ(S19, ctx, kind)),
    ];
    return [...shuffle(lesson17), ...shuffle(lesson18), ...shuffle(lesson19)];
  };

  // Every question whose spoken text has no random number and no table, for the audio generator
  // (.scripts/audio-texts.mjs). Its options may vary; only the text is read.
  build.fixed = () => [
    ...MATH.concepts17.map(concept(S17)), ...MATH.concepts18.map(concept(S18)), ...MATH.concepts19.map(concept(S19)),
    ...shapes.map((_, k) => drawing(k)), ...MATH.objects.map(object), solid(),
    ...ITEMS.map(classify),
    ...MATH.surveys.map(x => surveyQ(x, MATH.surveys.filter(y => y !== x))),
    ...MATH_PROBLEMS.fixed(),
  ];
  return build;
})();
