// User's breakfast portions and provisional prices (December 2026).
// Separate product entries keep existing recipes and their prices unchanged.
const product = (name, cat, per100, kc, prot, carb, fat, pack) => ({ name, cat, per100, kc, prot, carb, fat, pack, est: true, store: 'Costco' })
export const BREAKFAST_INGREDIENTS = {
  'apd-baguette': product('Au Pain Doré · demi-baguette', 'base', 13.49 / 30, 200 / .75, 7 / .75, 52, 2, '20 × 150 g · $13.49 (estimate)'),
  'breakfast-tenderloin': product('Solomillo de cerdo · crudo', 'carne', .84, 119, 21.6, 0, 3.9, '$8.40/kg (estimate)'),
  'breakfast-potato': product('Patatas amarillas · crudas', 'base', 10.20 / 45.4, 77, 2.07, 18, .1, '4.54 kg · $10.20 (estimate; confirm price)'),
  'breakfast-cheddar': product('Cheddar · desayuno', 'lacteo', 1.60, 408, 25.2, 1.3, 33.2, '$16/kg (estimate)'),
  'serrano-costa-brava': product('Serrano Costa Brava · parte aprovechable', 'carne', 4, 225, 31.67, 0, 10, '$40/kg edible portion (estimate)'),
  'mortadella-san-daniele': product('Mortadela San Daniele', 'carne', 11.34 / 9, 310, 18.2, 1.3, 25, '2 × 450 g · $11.34 (estimate)'),
  'ham-black-forest': product('Kirkland Black Forest · jamón cocido', 'carne', 1.815, 116, 21.6, 0, 3.4, '1 kg · $18.15 (estimate)'),
  'salmon-norwegian-fjord': product('Norwegian Fjord · ahumado', 'carne', 25.89 / 5.5, 220, 12 / .55, 0, 14.8, '550 g · $25.89 (estimate)'),
  'breakfast-arugula': product('Rúcula · desayuno', 'fresco', 4.53 / 3.12, 25, 2.6, 3.7, .7, '312 g · $4.53 (estimate)'),
  'breakfast-organic-egg': { name: 'Kirkland · huevo ecológico', cat: 'otro', perUnit: 13.49 / 24, kcu: 80, protu: 6.5, carbu: .5, fatu: 5.5, pack: '24 eggs · $13.49 (estimate)', est: true, store: 'Costco' },
  'breakfast-evoo': { name: 'AOVE · desayuno', cat: 'otro', perML: 28.79 / 3000, kcml: 8, protml: 0, carbml: 0, fatml: .9, pack: '3 L · $28.79 (estimate)', est: true, store: 'Costco' },
}
const grams = (k, amount) => ({ k, p: { grams: amount } })
const bread = () => grams('apd-baguette', 75)
const pork = () => grams('breakfast-tenderloin', 100)
const cheese = n => grams('breakfast-cheddar', n)
const egg = (units = 1) => ({ k: 'breakfast-organic-egg', p: { units } })
const recipe = (name, items) => ({ name, meals: ['desayuno'], quickBreakfast: true, noAove: true, items: [...items, { k: 'breakfast-evoo', p: { ml: 10 } }] })
export const QUICK_BREAKFASTS = {
  'qb-pork': recipe('Solomillo solo', [pork()]),
  'qb-pork-baguette': recipe('Bocadillo de solomillo', [bread(), pork()]),
  'qb-broken-eggs': recipe('Huevos rotos con serrano', [egg(), grams('breakfast-potato', 150), grams('serrano-costa-brava', 12)]),
  'qb-egg-cheddar': recipe('Bocadillo de huevo con cheddar', [bread(), egg(), cheese(30)]),
  'qb-mortadella': recipe('Bocadillo de mortadela con queso', [bread(), grams('mortadella-san-daniele', 50), cheese(30)]),
  'qb-pork-cheddar': recipe('Bocadillo de solomillo con queso', [bread(), pork(), cheese(25)]),
  'qb-serrano': recipe('Bocadillo de serrano con queso', [bread(), grams('serrano-costa-brava', 12), cheese(50)]),
  'qb-salmon': recipe('Tostadas de ahumado con rúcula', [bread(), grams('salmon-norwegian-fjord', 25), grams('breakfast-arugula', 10)]),
  'qb-ham': recipe('Bocadillo de jamón cocido con queso', [bread(), grams('ham-black-forest', 50), cheese(30)]),
  'qb-omelette': recipe('Bocadillo de tortilla y cheddar', [bread(), egg(2), cheese(25)]),
}
