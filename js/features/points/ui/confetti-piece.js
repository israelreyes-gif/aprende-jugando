import { h } from '../../../core/dom.js';

/** Una pieza del confeti: un emoji, o una imagen propia si el texto es la ruta de un .svg. */
export function confettiPiece(item) {
  return item.endsWith('.svg') ? h('img', { class: 'confetti__img', src: item, alt: '', width: 30, height: 30 }) : item;
}
