import { choiceQ } from '../../../../exercises/make/choice.js';

const tf = (id, text, isTrue, explain) => ({ id, ...choiceQ(`True or false? ${text}`, isTrue ? 'True' : 'False', [isTrue ? 'False' : 'True'], explain) });

// Verdaderas y falsas a partes iguales (6 y 6); con las de antes quedan 8 verdaderas y 9 falsas.
export const moreTrueFalse = [
  tf('m-tf-1', 'The kidneys make the urine.', true, 'True: the kidneys clean the blood and make the urine.'),
  tf('m-tf-2', 'The urethra carries the urine from the kidneys to the bladder.', false, 'False: the ureters do that. The urethra carries the urine out of the body.'),
  tf('m-tf-3', 'The bladder sends a message to the brain when it is full.', true, 'True: then we must go to the toilet.'),
  tf('m-tf-4', 'The ureters carry the urine out of the body.', false, 'False: the ureters carry the urine to the bladder.'),
  tf('m-tf-5', 'Sweat is a waste substance.', true, 'True: urine, faeces, sweat and carbon dioxide are waste substances.'),
  tf('m-tf-6', 'Oxygen is a waste substance.', false, 'False: the body needs oxygen.'),
  tf('m-tf-7', 'We have two bladders.', false, 'False: we have only one bladder.'),
  tf('m-tf-8', 'Exercise activates the sweat glands.', true, 'True: exercise or a hot environment increases the sweat rate.'),
  tf('m-tf-9', 'The kidneys are balloon-shaped.', false, 'False: the kidneys are bean-shaped. The bladder is balloon-shaped.'),
  tf('m-tf-10', 'The circulatory system picks up the waste substances from all the parts of our body.', true, 'True: the circulatory system helps in the excretory processes.'),
  tf('m-tf-11', 'The sweat glands are part of the urinary system.', false, 'False: the sweat glands are part of the excretory system, not of the urinary system.'),
  tf('m-tf-12', 'Faeces are a waste substance.', true, 'True: the digestive system removes the faeces.'),
];
