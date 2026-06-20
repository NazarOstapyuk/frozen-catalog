export type Product = {
  id: string;
  name: string;
  short: string;
  ingredients: string;
  weight: number;
  kcal: number;
  p: number;
  f: number;
  c: number;
};

export const BRAND = {
  name: '7 СОРОК',
  tagline: 'Заморожені напівфабрикати',
  logo: '/logo-7sorok.png',
};

export const PRODUCTS: Product[] = [
  { id: 'var-kartoplya', name: 'Вареники з картоплею та грибами', short: 'вареники · картопля', ingredients: 'Борошно пшеничне, вода, картопля, печериці, цибуля смажена, олія соняшникова, сіль, перець чорний.', weight: 450, kcal: 175, p: 4.8, f: 4.2, c: 29 },
  { id: 'var-vyshnya', name: 'Вареники з вишнею', short: 'вареники · вишня', ingredients: 'Борошно пшеничне, вода, вишня заморожена, цукор, крохмаль кукурудзяний, сіль.', weight: 400, kcal: 215, p: 4.2, f: 2.8, c: 44 },
  { id: 'var-syr', name: 'Вареники з сиром', short: 'вареники · сир', ingredients: 'Борошно пшеничне, вода, сир кисломолочний 9%, цукор, яйце, ванілін, сіль.', weight: 400, kcal: 248, p: 11, f: 7, c: 36 },
  { id: 'pelmeni-dom', name: 'Пельмені «Домашні»', short: 'пельмені · мікс', ingredients: 'Борошно пшеничне, вода, свинина, яловичина, цибуля, яйце, сіль, перець чорний, перець білий.', weight: 500, kcal: 275, p: 12, f: 14, c: 24 },
  { id: 'pelmeni-kurka', name: 'Пельмені з куркою', short: 'пельмені · курка', ingredients: 'Борошно пшеничне, вода, філе куряче, цибуля, яйце, сіль, перець чорний, зелень.', weight: 500, kcal: 248, p: 13, f: 9, c: 27 },
  { id: 'khinkali', name: 'Хінкалі з телятиною', short: 'хінкалі · телятина', ingredients: 'Борошно пшеничне, вода, телятина, цибуля, часник, кінза, зіра, сіль, перець чорний.', weight: 500, kcal: 235, p: 11, f: 8, c: 28 },
  { id: 'chebureky', name: 'Чебуреки з м\'ясом', short: 'чебуреки · м\'ясо', ingredients: 'Борошно пшеничне, вода, свинина, яловичина, цибуля, олія соняшникова, сіль, перець чорний.', weight: 400, kcal: 268, p: 9, f: 13, c: 28 },
  { id: 'mlyntsi', name: 'Млинці з м\'ясом', short: 'млинці · м\'ясо', ingredients: 'Борошно пшеничне, молоко, яйце, яловичина відварна, цибуля смажена, олія, цукор, сіль.', weight: 360, kcal: 215, p: 9, f: 8, c: 26 },
  { id: 'nalysnyky', name: 'Налисники з сиром', short: 'налисники · сир', ingredients: 'Борошно пшеничне, молоко, яйце, сир кисломолочний 9%, цукор, родзинки, вершкове масло, сіль.', weight: 360, kcal: 232, p: 8, f: 9, c: 30 },
  { id: 'holubtsi', name: 'Голубці з м\'ясом та рисом', short: 'голубці · м\'ясо', ingredients: 'Капуста білокачанна, свинина, рис, цибуля, морква, томатна паста, олія, сіль, перець.', weight: 800, kcal: 142, p: 6, f: 7, c: 14 },
  { id: 'deruny', name: 'Деруни картопляні', short: 'деруни · картопля', ingredients: 'Картопля, борошно пшеничне, яйце, цибуля, олія соняшникова, сіль, перець чорний.', weight: 400, kcal: 196, p: 3.5, f: 9, c: 26 },
  { id: 'syrnyky', name: 'Сирники заморожені', short: 'сирники · сир', ingredients: 'Сир кисломолочний 9%, борошно пшеничне, яйце, цукор, манна крупа, ванілін, сіль.', weight: 300, kcal: 212, p: 12, f: 6, c: 28 },
];

export const PH_TINTS: [string, string][] = [
  ['#E9ECF1', '#D6DCE6'],
  ['#EAEDF1', '#D9DEE7'],
  ['#EBEEF2', '#DBE0E9'],
  ['#E8EBF0', '#D4DAE4'],
];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function productIndex(id: string): number {
  return PRODUCTS.findIndex((p) => p.id === id);
}
