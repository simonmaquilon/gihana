// Drawings for the question fields `fig` and `table` (described in math.js). Called by quiz.js, which owns `el`.
// Built with DOM calls and textContent only: no innerHTML.
const SVG_NS = 'http://www.w3.org/2000/svg';
const FIGURES = {
  triangle: ['polygon', { points: '60,10 112,90 8,90' }],
  rectangle: ['rect', { x: 10, y: 25, width: 100, height: 50 }],
  square: ['rect', { x: 25, y: 15, width: 70, height: 70 }],
  circle: ['circle', { cx: 60, cy: 50, r: 40 }],
};

function drawFigure(name) {
  const [tag, attrs] = FIGURES[name];
  const svg = document.createElementNS(SVG_NS, 'svg');
  const shape = document.createElementNS(SVG_NS, tag);
  svg.setAttribute('viewBox', '0 0 120 100');
  shape.setAttribute('class', 'shape');
  Object.entries(attrs).forEach(([k, v]) => shape.setAttribute(k, v));
  svg.append(shape);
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
