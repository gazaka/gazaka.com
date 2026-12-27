// Lights Out as a fuse box. Trips are made by playing backwards from "all on",
// so every board can be fixed. `todo` is the set of moves that still fixes it.
const root = document.querySelector('[data-breaker-box]');
const $ = (name) => root.querySelector(`[data-${name}]`);
const board = $('board');
const say = $('say');
const SIZES = [3, 3, 4, 4, 5];
let round = 0, size, on, todo, best, moves, tiles, focus;

// The tile one step away, or -1 at the edge of the board.
const step = (i, dx, dy) => {
  const x = (i % size) + dx, y = ((i / size) | 0) + dy;
  return x < 0 || y < 0 || x >= size || y >= size ? -1 : y * size + x;
};
const DIRS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
const near = (i) => [i, ...Object.values(DIRS).map((d) => step(i, ...d)).filter((n) => n >= 0)];
const press = (i) => {
  near(i).forEach((n) => (on[n] = !on[n]));
  todo.delete(i) || todo.add(i);
};
const where = (i) => `Row ${((i / size) | 0) + 1}, breaker ${(i % size) + 1}`;
const paint = () => {
  tiles.forEach((b, i) => {
    b.setAttribute('aria-checked', on[i]);
    b.tabIndex = i === focus ? 0 : -1;
    delete b.dataset.hint;
  });
  const off = on.filter((v) => !v).length;
  const m = `${moves} ${moves === 1 ? 'flip' : 'flips'}`;
  say.textContent = off
    ? `${off} tripped. ${moves ? `${m} so far` : `Can be fixed in ${best} or fewer`}.`
    : `Everything is on after ${m}. ${moves <= best ? 'Nobody even noticed.' : 'Nobody touch anything.'}`;
  root.toggleAttribute('data-done', !off);
  $('next').textContent = off ? 'New fault' : 'Break it again';
  $('hint').disabled = !off;
};
const deal = () => {
  size = SIZES[Math.min(round, SIZES.length - 1)];
  const cells = [...Array(size * size).keys()];
  on = cells.map(() => true);
  todo = new Set();
  cells.sort(() => Math.random() - 0.5).slice(0, Math.min(3 + round, 8)).forEach(press);
  if (on.every(Boolean)) return deal();
  best = todo.size;
  moves = focus = 0;
  board.style.setProperty('--n', size);
  tiles = on.map((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('role', 'switch');
    b.setAttribute('aria-label', where(i));
    b.append(document.createElement('i'));
    b.onclick = () => {
      if (root.hasAttribute('data-done')) return;
      press((focus = i));
      moves++;
      paint();
    };
    return b;
  });
  board.replaceChildren(...tiles);
  paint();
};

board.addEventListener('keydown', (e) => {
  if (!DIRS[e.key]) return;
  e.preventDefault();
  const to = step(focus, ...DIRS[e.key]);
  if (to < 0) return;
  tiles[focus].tabIndex = -1;
  tiles[(focus = to)].tabIndex = 0;
  tiles[focus].focus();
});
board.addEventListener('focusin', (e) => { focus = tiles.indexOf(e.target); });
$('next').onclick = () => { if (root.hasAttribute('data-done')) round++; deal(); };
$('hint').onclick = () => {
  const [i] = todo;
  tiles.forEach((b) => delete b.dataset.hint);
  tiles[i].dataset.hint = '';
  say.textContent = `Try ${where(i).toLowerCase()}.`;
};

root.removeAttribute('data-waiting');
deal();
