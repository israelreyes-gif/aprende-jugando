import { isHalloween, isChristmas } from '../../../shared/seasons.js';

const NORMAL = ['🎉', '⭐', '✨', '🎊', '⭐', '✨', '🎈', '🎉', '⭐', '🎊', '✨', '🎈', '🎉', '⭐', '🎊', '✨'];
/** Papá Noel dibujado aparte (pelo y barba blancos): el emoji del móvil no se puede cambiar. */
const SANTA = 'icons/papa-noel.svg';
const CHRISTMAS = ['❄️', SANTA, '⛄', '🎄', '❄️', '⭐', '🎁', '❄️', '🔔', '⛄', '🎄', '❄️', '⭐', '🎁', '❄️', '🦌'];
const HALLOWEEN = ['🦇', '🎃', '👻', '🕷️', '🦇', '🎃', '👻', '🕷️', '🦇', '🎃', '👻', '🕷️', '🦇', '🕷️', '👻', '🎃'];

/** Los emojis que caen en la celebración: 16 de confeti; en Halloween y Navidad 16 de cada temporada. */
export function confettiSet(date = new Date()) {
  if (isHalloween(date)) return HALLOWEEN;
  if (isChristmas(date)) return CHRISTMAS;
  return NORMAL;
}
