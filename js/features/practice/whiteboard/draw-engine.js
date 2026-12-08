/** Lápices de la pizarra. Colores fijos sobre fondo blanco. */
export const PENS = [
  { id: 'negro', color: '#26215C', label: 'Lápiz negro' },
  { id: 'azul', color: '#378ADD', label: 'Lápiz azul' },
  { id: 'rojo', color: '#E24B4A', label: 'Lápiz rojo' },
];

const PEN_WIDTH = 3;
const ERASER_WIDTH = 22;

/**
 * Lógica de dibujo sobre un contexto 2D (sin tocar el DOM, para poder probarla).
 * start/move/end reciben coordenadas en píxeles CSS del lienzo.
 */
export function createDrawing(ctx) {
  let color = PENS[0].color;
  let erase = false;
  let last = null;

  function style() {
    ctx.globalCompositeOperation = erase ? 'destination-out' : 'source-over';
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = erase ? ERASER_WIDTH : PEN_WIDTH;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }

  return {
    setPen(next) { color = next; erase = false; },
    setEraser() { erase = true; },
    isErasing: () => erase,
    isDrawing: () => last !== null,
    start(x, y) {
      last = [x, y];
      style();
      ctx.beginPath();
      ctx.arc(x, y, ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.fill();
    },
    move(x, y) {
      if (!last) return;
      style();
      ctx.beginPath();
      ctx.moveTo(last[0], last[1]);
      ctx.lineTo(x, y);
      ctx.stroke();
      last = [x, y];
    },
    end() { last = null; },
    clear(width, height) {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.restore();
    },
  };
}
