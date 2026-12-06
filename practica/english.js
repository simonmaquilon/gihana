// English subject, lesson "Working with sounds: oo": word lists and round builder. Pure: no DOM access.
const buildRoundEn = (() => {
  const SHORT = ['book', 'cook', 'look', 'hook', 'good', 'wood', 'hood', 'foot']; // oo as in hook
  const LONG = ['moon', 'spoon', 'noon', 'food', 'roof', 'boot', 'poof'];        // OO as in moon
  const WORDS = [...SHORT, ...LONG];
  const FAMILIES = [['look', 'book', 'cook', 'hook'], ['hood', 'good', 'wood'], ['noon', 'moon', 'spoon'], ['roof', 'poof']];
  const EMOJI = {
    book: '📖', moon: '🌙', food: '🍽️', wood: '🪵', spoon: '🥄',
    good: '👍', foot: '🦶', roof: '🏠', cook: '👩‍🍳', boot: '👢',
  };
  const SOUNDS = ['oo as in hook', 'OO as in moon'];
  const FILLERS = 'bcdfghjklmnpqrstvwxz'; // consonants only

  const rhyme = target => {
    const family = FAMILIES.find(f => f.includes(target));
    const others = FAMILIES.filter(f => f !== family).flat();
    const right = pick(family.filter(w => w !== target), 1)[0];
    return { s: '🎵 Rhymes', q: `Which word rhymes with ${target}?`, big: target, o: [right, ...pick(others, 2)] };
  };
  const sound = word =>
    ({ s: '🔊 Sounds', q: 'Which «oo» sound does this word have?', big: word, o: SOUNDS, a: LONG.includes(word) ? 1 : 0, fixed: true, row: true });
  const hidden = word => {
    const letters = word.split('').flatMap(c => [FILLERS[rnd(FILLERS.length)], c]).slice(1);
    const o = [word, ...pick(WORDS.filter(w => w !== word), 2)];
    return { s: '🔎 Hidden word', q: 'Read every other letter, starting with the first. Which word is hidden?', big: letters.join(' '), o };
  };
  const spell = word =>
    ({ s: '✏️ Spelling', t: 'order', q: 'Listen and tap the letters to spell the word.', big: EMOJI[word], pic: true, w: word.split(''), j: '', say: word });

  return () => shuffle([
    ...pick(FAMILIES.flat(), 4).map(rhyme),
    ...pick(WORDS, 5).map(sound),
    ...pick(WORDS, 5).map(hidden),
    ...pick(Object.keys(EMOJI), 6).map(spell),
  ]);
})();
