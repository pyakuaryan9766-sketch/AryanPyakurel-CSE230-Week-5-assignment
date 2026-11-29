export const TARGET_WORDS = [
  'LOGIC', 'SHIFT', 'CLOUD', 'FRAME', 'PIXEL', 'STACK', 'QUERY', 'CRYPT'
];

export function pickSecretCode(lastWord = '') {
  const choices = TARGET_WORDS.filter((entry) => entry !== lastWord);
  const pickedIndex = Math.floor(Math.random() * choices.length);
  return choices[pickedIndex];
}

export function evaluateGuess(attempt, answer) {
  const len = answer.length;
  const marks = new Array(len).fill('void');
  const freq = {};

  let cursor = 0;
  while (cursor < len) {
    const targetLetter = answer[cursor];
    if (attempt[cursor] === targetLetter) {
      marks[cursor] = 'exact';
    } else {
      freq[targetLetter] = (freq[targetLetter] || 0) + 1;
    }
    cursor += 1;
  }

  cursor = 0;
  while (cursor < len) {
    if (marks[cursor] !== 'exact') {
      const guessLetter = attempt[cursor];
      if (freq[guessLetter] > 0) {
        marks[cursor] = 'shifted';
        freq[guessLetter] -= 1;
      }
    }
    cursor += 1;
  }

  return marks;
}

export function getLetterStatuses(attemptsList, answer) {
  const level = { void: 1, shifted: 2, exact: 3 };
  const map = {};

  for (const item of attemptsList) {
    const grades = evaluateGuess(item, answer);
    item.split('').forEach((ch, i) => {
      const grade = grades[i];
      if (!map[ch] || level[grade] > level[map[ch]]) {
        map[ch] = grade;
      }
    });
  }

  return map;
}