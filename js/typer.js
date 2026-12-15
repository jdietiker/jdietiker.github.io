// Type-and-backspace animation for a ".typebox" heading.

const TYPE_MS = 90;      // time per letter typed
const DELETE_MS = 50;    // time per letter backspaced
const HOLD_MS = 4000;    // pause once a phrase is fully typed
const EMPTY_MS = 400;    // pause when the box is empty

function startTyper(id, phrases, firstPhrases = []) {
  const box = document.getElementById(id);
  const wait = ms => new Promise(r => setTimeout(r, ms));

  // invisible copies of every phrase
  for (const p of phrases) {
    const s = document.createElement("span");
    s.className = "sizer";
    s.setAttribute("aria-hidden", "true");
    s.textContent = p;
    box.parentElement.appendChild(s);
  }

  // the first phrases in order, then random phrases
  const queue = [...firstPhrases];
  function nextPhrase(current) {
    if (queue.length) return queue.shift();
    let p;
    do { p = phrases[Math.floor(Math.random() * phrases.length)]; } while (p === current);
    return p;
  }

  (async () => {
    let text = box.textContent;
    let current = text;
    while (true) {
      await wait(HOLD_MS);
      while (text.length) {
        text = text.slice(0, -1);
        box.textContent = text;
        await wait(DELETE_MS);
      }
      await wait(EMPTY_MS);
      current = nextPhrase(current);
      for (const ch of current) {
        text += ch;
        box.textContent = text;
        await wait(TYPE_MS);
      }
    }
  })();
}
