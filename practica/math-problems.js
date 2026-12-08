// Mathematics word problems: each generator draws random numbers and returns a question. Pure: no DOM access.
const MATH_PROBLEMS = (() => {
  const { S17, S18 } = MATH;
  const int = (lo, hi) => lo + rnd(hi - lo + 1);
  // 3 or 4 distinct numeric options near n, never below 1; the right one first.
  const options = n => [n, ...pick([-3, -2, -1, 1, 2, 3].map(d => n + d).filter(v => v >= 1), 2 + rnd(2))];
  const numeric = (s, q, n) => ({ s, q, o: options(n) });

  // Shape [name, sides] built with carrizos and bolitas, and the two questions asked about it.
  const FRAMES = [['un triángulo', 3], ['un cuadrado', 4], ['un rectángulo', 4]];
  const FRAME_ASKS = ['¿Cuántos carrizos uso?', '¿Cuántas bolitas uso?'];
  const frame = ([shape, n], ask) =>
    numeric(S17, `Armo ${shape} con carrizos (lados) y bolitas (vértices). ${ask}`, n);

  const p17 = [
    () => {
      const L = int(5, 12), C = int(2, L - 1);
      return numeric(S17, `Un álbum rectangular tiene flores en la orilla: ${L} en cada lado largo y ${C} en cada lado corto. ¿Cuántas flores tiene?`, 2 * L + 2 * C);
    },
    () => {
      const n = int(2, 9);
      return numeric(S17, `Tengo ${n} trozos cuadrados de papel. Pego una carita en cada vértice. ¿Cuántas caritas pego?`, 4 * n);
    },
    () => {
      const a = int(1, 6), b = int(1, 6);
      return numeric(S17, `Armo ${a} cuadrados y ${b} triángulos. Pongo una paleta en cada lado. ¿Cuántas paletas uso?`, 4 * a + 3 * b);
    },
    () => {
      const m = int(2, 4), L = int(2, 5), C = int(1, L - 1);
      return numeric(S17, `Hay ${m} mesas rectangulares. Cada mesa tiene ${L} sillas en cada lado largo y ${C} en cada lado corto. ¿Cuántas sillas hay?`, m * (2 * L + 2 * C));
    },
    () => frame(pick(FRAMES, 1)[0], pick(FRAME_ASKS, 1)[0]),
  ];

  const p18 = [
    () => {
      const a = int(1, 5), b = int(1, 5), c = int(1, 5), rest = int(1, 5);
      return numeric(S18, `A ${a + b + c + rest} amigos les preguntamos su mascota. ${a} dijeron perro, ${b} gato, ${c} tortuga y el resto, hámster. ¿Cuántos tienen hámster?`, rest);
    },
    () => {
      const [p1, p2, p3, p4, p5] = pick(MATH.provinces, 5);
      const a = int(4, 9), b = int(1, 4), c = int(1, 4), half = int(2, 5);
      return numeric(S18, `De ${a + b + c + 2 * half} compañeros, ${a} son de ${p1}, ${b} de ${p2} y ${c} de ${p3}. El resto es de ${p4} y de ${p5}, la misma cantidad de cada una. ¿Cuántos son de ${p4}?`, half);
    },
  ];

  // Every `frame` question: its text has no random number, so the audio generator can list it.
  const fixed = () => FRAMES.flatMap(f => FRAME_ASKS.map(ask => frame(f, ask)));

  return { options, numeric, p17, p18, fixed };
})();
