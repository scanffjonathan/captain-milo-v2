/* Manipulation commune à tous les puzzles (Milo et Mila) : toucher une pièce puis
   son contour, ou la faire glisser. Les événements pointer couvrent doigt, stylet et
   souris ; le glisser-déposer HTML5 ne démarre pas de façon fiable au doigt. */
const DRAG_THRESHOLD = 8;
const BOARD_WIDTH = 720;
let dragging = false;

/* pieceKey / slotKey : noms dataset ; getSelected / setSelected : pièce choisie au toucher ;
   place(id, slot) : pose la pièce si le contour correspond, sinon ne fait rien. */
export function bindPuzzlePieces({ pieceSelector, slotSelector, pieceKey, getSelected, setSelected, place }) {
  const pieces = document.querySelectorAll(pieceSelector);
  const select = piece => { setSelected(piece.dataset[pieceKey]); pieces.forEach(x => x.classList.toggle('selected', x === piece)); };

  document.querySelectorAll(slotSelector).forEach(slot => slot.addEventListener('click', () => {
    const id = getSelected();
    if (id !== null && id !== undefined) place(id, slot);
  }));

  pieces.forEach(piece => {
    piece.addEventListener('click', () => select(piece));
    piece.addEventListener('dragstart', event => event.preventDefault());
    piece.addEventListener('pointerdown', event => {
      if (event.button !== 0 || dragging) return;
      dragging = true;
      const { pointerId, clientX: startX, clientY: startY } = event;
      let ghost = null;
      const move = e => {
        if (e.pointerId !== pointerId) return;
        if (!ghost) {
          if (Math.hypot(e.clientX - startX, e.clientY - startY) <= DRAG_THRESHOLD) return;
          ghost = createGhost(piece);
          piece.classList.add('dragging');
        }
        ghost.style.left = `${e.clientX}px`;
        ghost.style.top = `${e.clientY}px`;
      };
      const stop = () => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', finish);
        window.removeEventListener('pointercancel', cancel);
        ghost?.remove();
        piece.classList.remove('dragging');
        dragging = false;
      };
      const finish = e => {
        if (e.pointerId !== pointerId) return;
        const moved = Boolean(ghost);
        stop();
        if (!moved) return;
        const target = document.elementFromPoint(e.clientX, e.clientY);
        const slot = target?.closest(slotSelector);
        if (slot) place(piece.dataset[pieceKey], slot);
        else if (target && piece.contains(target)) select(piece);
      };
      const cancel = e => { if (e.pointerId === pointerId) stop(); };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', finish);
      window.addEventListener('pointercancel', cancel);
    });
  });
}

/* Copie de la pièce à sa taille réelle sur le plateau, centrée sous le doigt. */
function createGhost(piece) {
  const svg = piece.querySelector('svg').cloneNode(true);
  const board = document.querySelector('.puzzle-board');
  const { width, height } = svg.viewBox.baseVal, scale = board.clientWidth / BOARD_WIDTH;
  const ghost = document.createElement('div');
  ghost.className = 'puzzle-ghost';
  ghost.style.width = `${width * scale}px`;
  ghost.style.height = `${height * scale}px`;
  ghost.append(svg);
  document.body.append(ghost);
  return ghost;
}
