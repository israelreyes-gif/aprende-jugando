import { choiceQ } from '../../../../exercises/make/choice.js';
import { orderQ } from '../../../../exercises/make/order.js';
import { textQ } from '../../../../exercises/make/text.js';

export const moreWrite = [
  { id: 'm-text-urethra', ...textQ('Write the word: the tube that carries the urine from the bladder out of the body is the ______.', ['urethra'], 'The urethra carries the urine out of the body.') },
  { id: 'm-text-ureters', ...textQ('Write the word: the two ______ carry the urine from the kidneys to the bladder.', ['ureters'], 'The ureters carry the urine to the bladder.') },
  { id: 'm-text-water', ...textQ('Write the word: urine is 95% ______.', ['water'], 'Urine is made with toxins and excess water (95%).') },
  { id: 'm-text-pore', ...textQ('Write the word: the duct of a sweat gland opens onto the skin through a ______.', ['pore'], 'The duct opens onto the skin surface through a pore.') },
  { id: 'm-text-co2', ...textQ('Write the words: the respiratory system releases ______ ______.', ['carbon dioxide'], 'The respiratory system releases carbon dioxide.') },
  { id: 'm-text-coiled', ...textQ('Write the word: the body of a sweat gland is made up of a ______ tube.', ['coiled'], 'The body of the gland is a coiled tube.') },
  { id: 'm-order-toilet', ...orderQ('Put in order:', ['The bladder fills with urine', 'The bladder sends a message to the brain', 'We go to the toilet'], 'The bladder fills, it sends a message to the brain that it is full, and we must go to the toilet.') },
  { id: 'm-es-urethra', ...choiceQ('¿Qué significa "urethra"?', 'uretra', ['uréter', 'vejiga', 'riñón'], 'Urethra = uretra.') },
  { id: 'm-es-ureters', ...choiceQ('¿Qué significa "ureters"?', 'uréteres', ['uretra', 'vejiga', 'riñones'], 'Ureters = uréteres.') },
  { id: 'm-es-urine', ...choiceQ('¿Qué significa "urine"?', 'orina', ['sudor', 'sangre', 'saliva'], 'Urine = orina.') },
  { id: 'm-es-pore', ...choiceQ('¿Qué significa "pore"?', 'poro', ['piel', 'glándula', 'conducto'], 'Pore = poro.') },
  { id: 'm-es-gland', ...choiceQ('¿Qué significa "gland"?', 'glándula', ['poro', 'uretra', 'vejiga'], 'Gland = glándula.') },
];
