const app = document.getElementById('app');
let sub = SUBJECTS[0], round, i, ok, miss; // current subject and round state

const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};
// Text read aloud for a question; the audio generator (.scripts/audio-texts.mjs) lists the fixed ones.
const spoken = q => q.say || q.q + ' ' + (q.big || (q.w ? '' : q.t === 'tap' ? q.o.join(' ') : ''));
let voice; // audio file playing now, if any
function say(text) {
  if (voice) voice.pause();
  voice = null;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const file = AUDIO[text.trim()]; // pregenerated audio of this exact text, if any (audio-index.js)
  if (!file) return speak(text);
  const a = voice = new Audio(file);
  a.play().catch(() => { if (voice === a) speak(text); }); // a missing or broken file falls back to the browser voice
}
function speak(text) {
  if (!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(text.replace(/[^\p{L}\p{N}\s.,¿?¡!…]/gu, ''));
  u.lang = sub.speech; u.rate = 0.9;
  speechSynthesis.speak(u);
}

function show() {
  const q = round[i];
  app.innerHTML = '';
  const top = el('div', 'top');
  top.append(el('span', 'badge', q.s), el('span', '', sub.ui.counter(i + 1, round.length)));
  const bar = el('div', 'bar'), fill = el('div');
  fill.style.width = (i / round.length * 100) + '%';
  bar.append(fill);

  const qp = el('p', 'q', q.q + ' ');
  const sb = el('button', 'say', '🔊');
  sb.title = sub.ui.listen;
  sb.onclick = () => say(spoken(q));
  qp.append(sb);
  app.append(top, bar, qp);
  if (q.big) app.append(el('div', q.pic ? 'big pic' : 'big', q.big));
  if (q.fig) app.append(drawFigure(q.fig));
  if (q.table) app.append(drawTable(q.table));

  const body = el('div'), fb = el('div', 'fb'), next = el('button', 'main hide');
  next.textContent = i + 1 < round.length ? sub.ui.next : sub.ui.seeGrade;
  next.onclick = () => { i++; i < round.length ? show() : end(); };
  app.append(body, fb, next);

  const done = (good, right) => {
    if (good) { ok++; fb.textContent = sub.ui.right; fb.style.color = '#2f9e44'; }
    else { miss.push({ q: q.q + (q.big ? ' «' + q.big + '»' : ''), right }); fb.textContent = sub.ui.wrong + right; fb.style.color = '#e03131'; }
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
  const sep = q.j ?? ' '; // joiner of the pieces: words are spaced, letters are not
  const target = q.w.join(sep);
  let bank;
  do { bank = shuffle(q.w.map((w, k) => k)); } while (bank.map(k => q.w[k]).join(sep) === target);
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
    const good = placed.map(k => q.w[k]).join(sep) === target;
    draw();
    slot.classList.add(good ? 'good' : 'bad');
    done(good, target);
  };
  draw();
}

function end() {
  const grade = 1 + 4 * ok / round.length, u = sub.ui;
  app.innerHTML = '';
  const n = el('div', 'grade center', grade.toFixed(1));
  n.style.color = grade >= 4 ? '#2f9e44' : grade >= 3 ? '#f08c00' : '#e03131';
  app.append(
    el('h1', '', u.gradeIs), n,
    el('div', 'stars center', '⭐'.repeat(Math.round(grade)) + '☆'.repeat(5 - Math.round(grade))),
    el('p', 'q center', u.msgs[grade >= 4.5 ? 0 : grade >= 4 ? 1 : grade >= 3 ? 2 : 3]),
    el('p', 'center', u.correct(ok, round.length))
  );
  if (miss.length) {
    app.append(el('p', 'q', u.review));
    const ul = el('ul');
    miss.forEach(m => {
      const li = el('li', '', m.q + ' → ');
      li.append(el('b', '', m.right));
      ul.append(li);
    });
    app.append(ul);
  }
  const b = el('button', 'main', u.retry);
  b.onclick = home;
  app.append(b);
}
