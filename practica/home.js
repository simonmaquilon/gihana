// Home screen: subject switch and start button. Loaded last: it renders the first screen.
function home() {
  document.documentElement.lang = sub.speech.slice(0, 2);
  document.title = sub.docTitle;
  app.innerHTML = '';
  const group = el('div', 'row switch');
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', 'Subject / Materia');
  SUBJECTS.forEach(s => {
    const b = el('button', 'lang', s.name);
    b.setAttribute('aria-pressed', String(s === sub));
    b.onclick = () => { sub = s; home(); app.querySelector('.lang[aria-pressed="true"]').focus(); };
    group.append(b);
  });
  app.append(group, el('h1', '', sub.title), el('p', 'center', sub.sub), el('p', 'center', sub.intro));
  const b = el('button', 'main', sub.ui.start);
  b.onclick = () => { round = sub.build(); i = 0; ok = 0; miss = []; show(); };
  app.append(b);
}

home();
