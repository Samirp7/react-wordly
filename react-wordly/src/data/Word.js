export const WORDS = [
  'REACT', 'STATE', 'HOOKS', 'PROPS', 'BUILD',
  'LOGIC', 'STYLE', 'INPUT', 'ARRAY', 'CLASS',
  'EVENT', 'FRAME', 'GRAPH', 'INDEX', 'MODAL',
  'NODES', 'PIXEL', 'QUERY', 'ROUTE', 'STACK',
  'TABLE', 'TOKEN', 'VALUE', 'WIDTH', 'WRITE'
];

export function getRandomWord() {
  const randomIndex = Math.floor(Math.random() * WORDS.length);
  return WORDS[randomIndex];
}