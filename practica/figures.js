// Drawings for the question fields `fig` and `table` (described in math.js; science.js adds four moon `fig` values).
// Called by quiz.js, which owns `el`. Built with DOM calls and textContent only: no innerHTML.
const SVG_NS = 'http://www.w3.org/2000/svg';
const MOON = { cx: 60, cy: 50, r: 40 };
// Lit part of the Moon as seen from the northern hemisphere: the right half waxing, the left half waning.
const LIT = {
  'moon-new': null,
  'moon-waxing': ['path', { d: 'M60,10 A40,40 0 0 1 60,90 Z' }],
  'moon-full': ['circle', MOON],
  'moon-waning': ['path', { d: 'M60,10 A40,40 0 0 0 60,90 Z' }],
};
const moon = name => [
  ['circle', MOON, 'moon-dark'], ...(LIT[name] ? [[...LIT[name], 'moon-lit']] : []), ['circle', MOON, 'moon-edge'],
];
// Each `fig` value is a list of [tag, attributes, class]; the class defaults to 'shape'.
const FIGURES = {
  triangle: [['polygon', { points: '60,10 112,90 8,90' }]],
  rectangle: [['rect', { x: 10, y: 25, width: 100, height: 50 }]],
  square: [['rect', { x: 25, y: 15, width: 70, height: 70 }]],
  circle: [['circle', MOON]],
  ...Object.fromEntries(Object.keys(LIT).map(name => [name, moon(name)])),
};

function drawFigure(name) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 120 100');
  FIGURES[name].forEach(([tag, attrs, cls = 'shape']) => {
    const part = document.createElementNS(SVG_NS, tag);
    part.setAttribute('class', cls);
    Object.entries(attrs).forEach(([k, v]) => part.setAttribute(k, v));
    svg.append(part);
  });
  const box = el('div', 'big');
  box.append(svg);
  return box;
}

function drawTable(rows) {
  const table = el('table', 'tbl');
  rows.forEach(([label, value]) => {
    const tr = el('tr');
    tr.append(el('th', '', label), el('td', '', value));
    table.append(tr);
  });
  return table;
}
