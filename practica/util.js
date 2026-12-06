// Random helpers shared by the round builders and the quiz.
const rnd = n => Math.floor(Math.random() * n);
const shuffle = arr => {
  const a = arr.slice();
  for (let k = a.length - 1; k > 0; k--) {
    const j = rnd(k + 1);
    [a[k], a[j]] = [a[j], a[k]];
  }
  return a;
};
const pick = (arr, n) => shuffle(arr).slice(0, n);
