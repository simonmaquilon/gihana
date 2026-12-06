const app = document.getElementById('app');
let i, ok, miss;

const shuffle = arr => {
  const a = arr.slice();
  for (let k = a.length - 1; k > 0; k--) {
    const j = Math.floor(Math.random() * (k + 1));
    [a[k], a[j]] = [a[j], a[k]];
  }
  return a;
};
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};
function say(text) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/[^\p{L}\p{N}\s.,¿?¡!…]/gu, ''));
  u.lang = 'es-MX'; u.rate = 0.9;
  speechSynthesis.speak(u);
}

function home() {
  app.innerHTML = '';
  app.append(
    el('h1', '', '🌟 ¡A practicar! 🌟'),
    el('p', 'center', 'La oración y los medios de comunicación'),
    el('p', 'center', `Son ${Q.length} preguntas. Al contestar verás si acertaste, y al final tendrás tu nota del 1 al 5.`)
  );
  const b = el('button', 'main', '¡Empezar! 🚀');
  b.onclick = () => { i = 0; ok = 0; miss = []; show(); };
  app.append(b);
}

function show() {
  const q = Q[i];
  app.innerHTML = '';
  const top = el('div', 'top');
  top.append(el('span', 'badge', q.s), el('span', '', `Pregunta ${i + 1} de ${Q.length}`));
  const bar = el('div', 'bar'), fill = el('div');
  fill.style.width = (i / Q.length * 100) + '%';
  bar.append(fill);

  const qp = el('p', 'q', q.q + ' ');
  const sb = el('button', 'say', '🔊');
  sb.title = 'Escuchar la pregunta';
  sb.onclick = () => say(q.q + ' ' + (q.big || (q.w ? '' : q.t === 'tap' ? q.o.join(' ') : '')));
  qp.append(sb);
  app.append(top, bar, qp);
  if (q.big) app.append(el('div', 'big', q.big));

  const body = el('div'), fb = el('div', 'fb'), next = el('button', 'main hide');
  next.textContent = i + 1 < Q.length ? 'Siguiente ➡️' : 'Ver mi nota 🏆';
  next.onclick = () => { i++; i < Q.length ? show() : end(); };
  app.append(body, fb, next);

  const done = (good, right) => {
    if (good) { ok++; fb.textContent = '✅ ¡Muy bien!'; fb.style.color = '#2f9e44'; }
    else { miss.push({ q: q.q + (q.big ? ' «' + q.big + '»' : ''), right }); fb.textContent = '❌ Era: ' + right; fb.style.color = '#e03131'; }
    next.classList.remove('hide');
    next.focus();
  };

  if (q.t === 'order') return order(q, body, done);

  const a = q.a || 0;
  let opts = q.o.map((txt, k) => ({ txt, good: k === a }));
  if (!q.fixed && q.t !== 'tap') opts = shuffle(opts);
  if (q.t === 'tap' || q.row) body.className = 'row';
  const btns = opts.map(o => {
    const b = el('button', 'opt', o.txt);
    b.onclick = () => {
      btns.forEach((x, k) => { x.disabled = true; if (opts[k].good) x.classList.add('good'); });
      if (!o.good) b.classList.add('bad');
      done(o.good, q.o[a]);
    };
    body.append(b);
    return b;
  });
}

function order(q, body, done) {
  const target = q.w.join(' ');
  let bank;
  do { bank = shuffle(q.w.map((w, k) => k)); } while (bank.map(k => q.w[k]).join(' ') === target);
  let placed = [], locked = false;
  const slot = el('div', 'row slot'), pool = el('div', 'row');
  body.append(slot, pool);

  const draw = () => {
    slot.innerHTML = ''; pool.innerHTML = '';
    placed.forEach(k => {
      const b = el('button', 'opt', q.w[k]);
      b.disabled = locked;
      b.onclick = () => { placed = placed.filter(x => x !== k); bank.push(k); draw(); };
      slot.append(b);
    });
    bank.forEach(k => {
      const b = el('button', 'opt', q.w[k]);
      b.onclick = () => { bank = bank.filter(x => x !== k); placed.push(k); draw(); check(); };
      pool.append(b);
    });
  };
  const check = () => {
    if (bank.length) return;
    locked = true;
    const good = placed.map(k => q.w[k]).join(' ') === target;
    draw();
    slot.classList.add(good ? 'good' : 'bad');
    done(good, target);
  };
  draw();
}

function end() {
  const nota = 1 + 4 * ok / Q.length;
  const msg = nota >= 4.5 ? '¡Excelente! Eres una campeona 🏆'
    : nota >= 4 ? '¡Muy buen trabajo! 🎉'
    : nota >= 3 ? '¡Bien! Puedes mejorar un poquito más 💪'
    : 'Vamos a repasar y a intentarlo otra vez 📚';
  app.innerHTML = '';
  const n = el('div', 'grade center', nota.toFixed(1));
  n.style.color = nota >= 4 ? '#2f9e44' : nota >= 3 ? '#f08c00' : '#e03131';
  app.append(
    el('h1', '', 'Tu nota es'), n,
    el('div', 'stars center', '⭐'.repeat(Math.round(nota)) + '☆'.repeat(5 - Math.round(nota))),
    el('p', 'q center', msg),
    el('p', 'center', `Respuestas correctas: ${ok} de ${Q.length}`)
  );
  if (miss.length) {
    app.append(el('p', 'q', 'Para repasar:'));
    const ul = el('ul');
    miss.forEach(m => {
      const li = el('li', '', m.q + ' → ');
      li.append(el('b', '', m.right));
      ul.append(li);
    });
    app.append(ul);
  }
  const b = el('button', 'main', 'Intentar de nuevo 🔄');
  b.onclick = home;
  app.append(b);
}

home();
