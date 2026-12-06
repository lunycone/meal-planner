// Single source of truth for all ingredients.
// Campos precio: per100 ($/100g) · perUnit ($/ud) · perML ($/ml) · perServing ($/plato) · flat
// Campos kcal:   kc (kcal/100g) · kcu (kcal/ud) · kcml (kcal/ml) · kcs (kcal/plato) · kcf
// NOTA: legumbres/arroz/pasta en PESO SECO → kcal en seco.

import { BREAKFAST_INGREDIENTS } from './quickBreakfasts'

export const ING = {
  ...BREAKFAST_INGREDIENTS,
  // BASES
  potato:          { name: 'Potato',              cat: 'base',     per100: 0.093, kc: 77, carb: 17.5,  prot: 2,   fat: 0.1, fib: 2.2, fibSol: 1.0, gi: 80, pack: '50 lb · $21.19',         per: '200g → $0.19' },
  rice:           { cookYield: 2.8, name: 'Rice',               cat: 'base',     per100: 0.18,  kc: 360, carb: 79, prot: 7,   fat: 0.7, fib: 0.4, fibSol: 0.1, gi: 73, pack: '20 kg · $36.69',         per: '75g dry → $0.14' },
  pasta:           { cookYield: 2.5, name: 'Pasta',               cat: 'base',     per100: 0.66,  kc: 360, carb: 74, prot: 13,  fat: 1.5, fib: 2.5, fibSol: 0.8, pack: '1 lb · $3.00',           per: '100g dry → $0.66' },
  'frozen-corn':            { name: 'Frozen corn',      cat: 'base',     per100: 1.11,  kc: 85, carb: 19,  prot: 3.3, fat: 1.2, fib: 2.4, fibSol: 0.3, pack: '450 g · $4.99',          per: '60g → $0.67' },
  artichoke:       { name: 'Artichoke',           cat: 'base',     perUnit: 1.99, kcu: 67, carbu: 14, protu: 3.5, fatu: 0.4, fibu: 5.4, pack: 'ea · $1.99',             per: 'ea → $1.99 · 67 kcal' },
  'sourdough-bread':{ name: 'Sourdough bread',      cat: 'base',     per100: 1.00,  kc: 265, carb: 51, fat: 1.6, prot: 9,  fib: 2.4, fibSol: 0.7, gi: 53, pack: '550 g · $5.50',           per: '60g → $0.60 · 159 kcal · 5.4g prot', est: true },
  'bagel-queenst': { name: 'Bagel Queen St. Bakery (Superfood, gluten-free)', cat: 'base', per100: 1.006, kc: 224, carb: 44, prot: 5.2, fat: 3.0, fib: 8.6, fibSol: 3.9, gi: 50, pack: '3×4 ea (1390g, Costco) · $13.99', per: '1 bagel (116g) → $1.17 · 260 kcal · 6g prot · 10g fiber (~4.6g sol / ~5.4g insol, approx.) — occasional breakfast', est: true },
  oats:           { name: 'Oats',         cat: 'base',     per100: 0.429, kc: 389, carb: 66, prot: 17,  fat: 7,   fib: 10.6, fibSol: 4.5, gi: 55, pack: '1 kg · $4.29',           per: '50g → $0.21 · 195 kcal' },
  'barley-flakes':  { name: 'Barley flakes (Ambrosia)', cat: 'base', per100: 0.416, kc: 354, carb: 75, prot: 10, fat: 2.2, fib: 15.6, fibSol: 6.0, pack: '454g · $1.89', per: '100g → $0.42 · 354 kcal' },
  'kamut-flakes':   { name: 'Kamut flakes (Ambrosia Organic)', cat: 'base', per100: 0.659, kc: 337, carb: 68, prot: 15, fat: 2.5, fib: 7.2, fibSol: 1.5, pack: '454g · $2.99', per: '100g → $0.66 · 337 kcal', organic: true },
  buckwheat:       { cookYield: 2.6, name: 'Buckwheat (Ambrosia Organic Toasted)', cat: 'base', per100: 1.033, kc: 343, carb: 72, prot: 13, fat: 3.4, fib: 10, fibSol: 1.5, pack: '454g · $4.69', per: '70g → $0.72 · 240 kcal', organic: true },
  pesto:           { name: 'Pesto',               cat: 'otro',     per100: 1.579, kc: 430, carb: 6, prot: 5,   fat: 42,  fib: 1,   pack: '190g · $3.00',           per: '30g → $0.47 · 129 kcal', est: true },
  flour:          { name: 'Flour (Ambrosia Unbleached All Purpose)', cat: 'base', per100: 0.277, kc: 364, carb: 76, prot: 10, fat: 1.4, fib: 2.7, fibSol: 0.7, gi: 70, pack: '2270g · $6.29', per: '80g → $0.22' },
  'chickpea-flour': { name: 'Chickpea flour (Ambrosia)', cat: 'base', per100: 0.428, kc: 387, carb: 58, prot: 22, fat: 7, fib: 11, fibSol: 1.5, gi: 35, pack: '908g · $3.89', per: '60g → $0.26 · 232 kcal · GI~35' },
  'masa-harina':   { name: 'Masa harina, nixtamalized (Maseca)', cat: 'base', per100: 0.500, kc: 363, carb: 76, prot: 10, fat: 4, fib: 7, fibSol: 1.0, gi: 52, pack: '2kg · $9.99', per: '55g → $0.28 · 200 kcal · GI~52' },
  sugar:          { name: 'Sugar',              cat: 'base',     per100: 0.15,  kc: 400, carb: 100, prot: 0,   fat: 0,   fib: 0,   pack: 'estimate',                per: '15g → $0.02', est: true },
  'organic-white-sugar': { name: 'Organic white sugar', cat: 'base', kc: 400, carb: 100, prot: 0, fat: 0, fib: 0, organic: true },
  'coconut-sugar': { name: 'Coconut sugar', cat: 'base', kc: 400, carb: 100, prot: 0, fat: 0, fib: 0, est: true },
  'baking-powder': { name: 'Baking powder', cat: 'otro', kc: 53, carb: 28, prot: 0, fat: 0, fib: 0, est: true },

  // LEGUMBRES (peso seco) — precios actualizados jun 2026
  'red-lentils':  { cookYield: 2.5, name: 'Red lentils',    cat: 'legumbre', per100: 0.220, kc: 340, carb: 60, prot: 24,  fat: 1,   fib: 7.9, fibSol: 1.0, brand: 'Divya Red Split Lentils',          store: 'Food Basics', pack: '1.81 kg · $3.98', per: '80g dry → $0.18' },
  'green-lentils': { cookYield: 2, name: 'Green lentils',   cat: 'legumbre', per100: 0.325, kc: 350, carb: 60, prot: 26,  fat: 1,   fib: 7.9, fibSol: 1.0, gi: 30, brand: "President's Choice Blue Menu",      store: 'No Frills',   pack: '2 kg · $6.50',    per: '80g dry → $0.26' },
  chickpeas:         { cookYield: 2.5, name: 'Chickpeas',         cat: 'legumbre', per100: 0.375, kc: 364, carb: 61, prot: 19,  fat: 6,   fib: 7.6, fibSol: 1.4, gi: 28, brand: 'Dunya Harvest Dried Chickpeas',    store: 'No Frills',   pack: '2 kg · $7.50',    per: '80g dry → $0.30' },
  'black-beans':     { cookYield: 2.5, name: 'Black beans',       cat: 'legumbre', per100: 0.300, kc: 340, carb: 62, prot: 22,  fat: 1.4, fib: 8.7, fibSol: 1.8, gi: 30, brand: 'Dunya Harvest Black Turtle Beans', store: 'FreshCo',     pack: '2 kg · $6.00',    per: '80g dry → $0.24' },
  'white-beans': { cookYield: 2.5, name: 'White beans',   cat: 'legumbre', per100: 0.299, kc: 330, carb: 60, prot: 22,  fat: 1,   fib: 6.3, fibSol: 1.6, brand: 'Dunya Harvest Great Northern Beans', store: 'FreshCo',   pack: '900 g · $2.69',   per: '80g dry → $0.24' },
  'kidney-beans':   { cookYield: 2.5, name: 'Red kidney beans',     cat: 'legumbre', per100: 0.333, kc: 333, carb: 60, prot: 22,  fat: 1.2, fib: 7.4, fibSol: 1.6, brand: 'Divya Red Kidney Beans',           store: 'Food Basics', pack: '1.8 kg · $5.99',  per: '80g dry → $0.27' },
  'romano-beans':    { cookYield: 2.5, name: 'Romano beans (pinto)', cat: 'legumbre', per100: 0.399, kc: 335, carb: 62, prot: 21,  fat: 1.2, fib: 7.0, fibSol: 1.5, gi: 38, brand: 'Cedar Romano Beans',              store: 'Food Basics', pack: '1 kg · $3.99',    per: '80g dry → $0.32' },

  // FRESCOS
  'whole-milk':             { name: 'Whole milk',      cat: 'fresco',   per100: 0.188, kc: 61, carb: 4.8,  prot: 3.2, fat: 3.3, fib: 0,    pack: '4L · $7.50',           per: '300ml → $0.56 · 183 kcal' },
  'skim-milk': { name: 'Skim milk',   cat: 'fresco',   per100: 0.188, kc: 35, carb: 5,  prot: 3.4, fat: 0.1, fib: 0,    pack: '4L · $7.50 (est.)',     per: '350ml → $0.66 · 123 kcal — for Maria\'s light snack: same protein as whole, almost no fat', est: true },
  'whey-protein':  { name: 'Protein powder (whey)', cat: 'proteina', per100: 3.500, kc: 375, carb: 8, prot: 80, fat: 4, fib: 0, pack: '1 kg · $35 est.',       per: '35g → $1.23 · 131 kcal · 28g prot — to take to work, no cooking', est: true },
  avocado:          { name: 'Avocado',          cat: 'fresco',   perUnit: 1.00, kcu: 250, carbu: 17, protu: 3,  fatu: 23, fibu: 13,  pack: '1 ea · $1.00',          per: '½ → $0.50 · 125 kcal' },
  passata:           { name: 'Tomato passata (Rosso Gargano)', cat: 'fresco', perML: 0.002899, kcml: 0.33, carbml: 0.06, protml: 0.013, fatml: 0.002, pack: '6×690ml (Costco) · $12.00', per: '1 jar (690ml) → $2.00', brand: 'Rosso Gargano', store: 'Costco' },
  'peeled-tomatoes': { name: 'Whole peeled tomatoes (Rosso Gargano)', cat: 'fresco', perML: 0.002637, kcml: 0.18, carbml: 0.035, protml: 0.01, fatml: 0.002, pack: '2.84 L (Costco) · $7.49', per: 'to blend → homemade passata', brand: 'Rosso Gargano', store: 'Costco', est: true },
  'yellow-onion':{ name: 'Yellow onion',  cat: 'fresco',   per100: 0.185, kc: 40, carb: 9.3,  prot: 1.1, fat: 0.1, fib: 1.7, pack: '10 lb · $8.39',         per: 'half ~$0.17' },
  'red-onion':  { name: 'Red onion',    cat: 'fresco',   per100: 0.216, kc: 40, carb: 9.3,  prot: 1.1, fat: 0.1, fib: 1.7, pack: '10 lb · $9.79',         per: 'half ~$0.20' },
  beet:              { name: 'Beet',              cat: 'fresco',   per100: 0.30,  kc: 43, carb: 9.6,  prot: 1.6, fat: 0.2, fib: 2.0, fibSol: 0.8, pack: '5 lb · $6.89',          per: 'med. ~$0.24' },
  lettuce:           { name: 'Lettuce',           cat: 'fresco',   perServing: 0.40, kcs: 10, carbs: 2, prots: 0.9, fats: 0.1, fibs: 1, pack: 'ea · $4.00',         per: '~$0.40/serving' },
  arugula:            { name: 'Arugula',            cat: 'fresco',   per100: 2.11,  kc: 25, carb: 3.7,  prot: 2.6, fat: 0.7, fib: 1.6, pack: '900 g · $19.00',        per: 'batch only' },
  carrot:         { name: 'Carrots (No Name Naturally Imperfect)', cat: 'fresco', per100: 0.220, kc: 41, carb: 9.6, prot: 0.9, fat: 0.2, fib: 2.8, fibSol: 1.4, pack: '2270 g · $5.00 (No Frills)',  per: '100g → $0.22' },
  'frozen-spinach':          { name: 'Frozen spinach',cat: 'fresco',   per100: 1.11,  kc: 23, carb: 3.6,  prot: 2.9, fat: 0.4, fib: 2.2, fibSol: 0.5, pack: '450 g · $4.99',         per: '80g → $0.89' },
  'frozen-peas': { name: 'Organic frozen peas (Costco)', cat: 'fresco', per100: 0.4596, kc: 81, carb: 14, prot: 5.4, fat: 0.4, fib: 5.5, fibSol: 1.2, pack: '2.5 kg (Costco) · $11.49', per: '80g → $0.37 · 65 kcal', organic: true, est: true },
  leek:            { name: 'Leek',            cat: 'fresco',   perUnit: 2.00, kcu: 55, carbu: 12.6,  protu: 1.4, fatu: 0.3, fibu: 1.8, pack: '3 ea · $5.99',       per: '½ → $1.00 · 27 kcal' },
  tomato:   { name: 'Fresh tomato (vine)', cat: 'fresco', per100: 0.660, kc: 18, carb: 3.9, prot: 0.9, fat: 0.2, fib: 1.2, pack: 'Organic Vine ~0.35 lb · $1.05 (~159g)', per: '120g → $0.79 · 22 kcal', organic: true },
  cucumber:   { name: 'English cucumber',        cat: 'fresco', per100: 0.286, kc: 15, carb: 3.6, prot: 0.6, fat: 0.1, fib: 0.5, pack: 'English cucumber · $1.00 (~350g)',     per: '100g → $0.29 · 15 kcal' },
  'zucchini-a1':    { name: 'Zucchini A1',      cat: 'fresco',   per100: 0.45,  kc: 17, carb: 3.1, prot: 1.2, fat: 0.3,  fib: 1.2, pack: '5 lb · $10.29 (~2.27kg)', per: '100g → $0.45', note: 'only if big batch that week' },
  'zucchini-organic':   { name: 'Organic zucchini',cat: 'fresco',   per100: 0.66,  kc: 17, carb: 3.1, prot: 1.2, fat: 0.3,  fib: 1.2, pack: '~0.23kg · $1.50',       per: '100g → $0.66', note: 'easier for normal weeks' },
  'zucchini-ref':         { name: 'Zucchini',         cat: 'fresco',   per100: 0.45,  kc: 17, carb: 3.1, prot: 1.2, fat: 0.3,  fib: 1.2, fibSol: 0.4, pack: 'A1 ref.',                per: '100g → $0.45', hideInTable: true },
  asparagus:        { name: 'Asparagus',        cat: 'fresco',   per100: 0.44,  kc: 20, carb: 3.9, prot: 2.2, fat: 0.1,  fib: 2.1, pack: '~0.68 kg · $2.97',      per: '120g → $0.53', jessica: true },
  broccoli:           { name: 'Broccoli',           cat: 'fresco',   per100: 0.55,  kc: 34, carb: 6.6, prot: 2.8, fat: 0.4,  fib: 2.6, fibSol: 1.0, pack: 'estimate · Jessica',    per: '—', est: true, jessica: true },
  'green-pepper': { name: 'Green pepper',    cat: 'fresco',   per100: 0.45,  kc: 30, carb: 4.6, prot: 0.9, fat: 0.2,  fib: 2.6, pack: '~$4.50/kg est.', per: '100g → $0.45 · 30 kcal', est: true },
  'yellow-pepper': { name: 'Yellow pepper', cat: 'fresco', per100: 0.55, kc: 27, carb: 6.3, prot: 1, fat: 0.2,  fib: 0.9, pack: '~$5.50/kg est.', per: '100g → $0.55 · 27 kcal', est: true },
  jalapeno:          { name: 'Jalapeño',           cat: 'fresco',   per100: 1.10,  kc: 29, carb: 6.5, prot: 0.9, fat: 0.4,  fib: 1.9, pack: 'ea ~40g · CA$11.00/kg', per: 'ea → $0.44 · 12 kcal' },
  'green-beans':     { name: 'Green beans', cat: 'fresco', per100: 0.60,  kc: 31, carb: 7, prot: 1.8, fat: 0.2,  fib: 3.4, pack: 'bunch ~0.08kg · $0.48', per: '80g → $0.48 · 25 kcal' },
  blueberries:         { name: 'Frozen blueberries (Farm Boy)', cat: 'fresco', per100: 0.977, kc: 57, carb: 14, prot: 0.7, fat: 0.3, fib: 2.4, fibSol: 0.5, gi: 53, pack: '2.25 kg · $21.99', per: '40g → $0.39 · 23 kcal' },
  strawberries:  { name: 'Organic sliced frozen strawberries (Costco)', cat: 'fresco', per100: 0.75, kc: 33, carb: 7.7, prot: 0.7, fat: 0.3, fib: 2.0, fibSol: 0.6, gi: 40, pack: '2 kg (Costco) · $15.00', per: '80g → $0.60 · 26 kcal', organic: true, est: true },
  // unitGrams (6 sep 2026): las recetas la miden en gramos (portion:{grams}),
  // pero en la tienda se compra por pieza, no pesada -- la lista de la compra
  // usa esto para mostrar "~N ud" en vez de gramos sueltos.
  banana:            { name: 'Banana',            cat: 'fresco',   per100: 0.110, kc: 89, carb: 23,  prot: 1.1, fat: 0.3, fib: 2.6, fibSol: 0.7, gi: 51, unitGrams: 120, store: 'Costco', pack: '3 lb (1.36 kg, Costco) · $1.50', per: '120g → $0.13 · 107 kcal' },
  mandarin:         { name: 'Mandarin / Clementine', cat: 'fresco', unitGrams: 74, per100: 0.660, kc: 53, carb: 13, prot: 0.9, fat: 0.2, fib: 1.7, fibSol: 1.0, pack: '907g · $5.99',          per: 'ea ~74g → $0.49 · 39 kcal' },
  grapes: { name: 'Grapes', cat: 'fresco', per100: 0.80, kc: 69, carb: 18, prot: 0.7, fat: 0.2, fib: 0.9, est: true, pack: 'price estimate — enter your store price', per: '100g · estimated nutrition and price' },
  orange:           { name: 'Orange',           cat: 'fresco',   per100: 0.440, kc: 47, carb: 12,  prot: 0.9, fat: 0.1, fib: 2.4, fibSol: 1.4, pack: '1.36kg · $5.99',        per: '½ ea ~100g → $0.44 · 47 kcal' },
  cantaloupe: { name: 'Cantaloupe',  cat: 'fresco',   per100: 0.233, kc: 34, carb: 8,  prot: 0.8, fat: 0.2, fib: 0.9, fibSol: 0.3, pack: '~1.5kg · $3.50 est.',   per: '200g → $0.47 · 68 kcal', est: true },
  hazelnuts:          { name: 'Hazelnuts (raw)',   cat: 'fresco',   per100: 2.203, kc: 628, carb: 17, prot: 15,  fat: 61,  fib: 9.7, fibSol: 1.2, store: 'Costco', pack: '908 g (Costco) · $20.00', per: '20g → $0.44 · 126 kcal' },
  macadamia:         { name: 'Macadamia',         cat: 'fresco',   per100: 2.40,  kc: 718, carb: 14, prot: 7.9, fat: 76,  fib: 8.6, fibSol: 1.6, pack: '1kg · $24.00',          per: '20g → $0.48 · 144 kcal' },
  'pumpkin-seeds':   { name: 'Organic pumpkin seeds (Costco)', cat: 'fresco', per100: 1.00, kc: 559, carb: 10.7, prot: 30.2, fat: 49.1, fib: 6.0, pack: '1.2 kg (Costco) · $12.00', per: '30g → $0.30 · 168 kcal', organic: true },
  chia:              { name: 'Chia seeds',    cat: 'fresco', per100: 1.50,  kc: 486, carb: 42, prot: 17,  fat: 31, fib: 34, fibSol: 7.0, gi: 1, pack: 'estimate',              per: '12g → $0.18 · 58 kcal', est: true },
  'sunflower-seeds': { name: 'Sunflower Seeds (Ambrosia)', cat: 'fresco', per100: 1.076, kc: 584, carb: 20, prot: 20.8, fat: 51.5, fib: 8.6, pack: '454g · $4.89', per: '30g → $0.32 · 175 kcal' },
  almonds:         { name: 'Almonds (Whole Natural)', cat: 'fresco', per100: 1.781, kc: 579, carb: 21.6, prot: 21.2, fat: 49.9, fib: 12.5, fibSol: 0.9, pack: '1 lb · $8.09', per: '20g → $0.36 · 116 kcal' },
  'shredded-coconut':    { name: 'Shredded coconut (Ambrosia Organic)', cat: 'fresco', per100: 2.154, kc: 660, carb: 24, prot: 6.9, fat: 65, fib: 15.1, pack: '227g · CA$4.89', per: '20g → $0.43 · 132 kcal', organic: true },

  // LÁCTEOS
  'feta-cow':    { name: 'Feta (Krinos)',    cat: 'lacteo', per100: 1.59, kc: 265, carb: 4, fib: 0, prot: 14, fat: 21, pack: '3 kg · $47.59',   per: '30g → $0.48 · 80 kcal', tag: 'vaca' },
  'feta-sheep':   { name: 'Feta',            cat: 'lacteo', per100: 3.50, kc: 265, carb: 4, fib: 0, prot: 14, fat: 21, pack: '400 g · $13.99',  per: '30g → $1.05', tag: 'oveja' },
  'goat-cheese':  { name: 'Goat cheese',  cat: 'lacteo', per100: 2.90, kc: 290, carb: 2, fib: 0, prot: 19, fat: 23, pack: '1 kg · $28.99',   per: '30g → $0.87' },
  ricotta:        { name: 'Ricotta',         cat: 'lacteo', per100: 1.298, kc: 174, carb: 3, fib: 0, prot: 11, fat: 13, pack: '500 g · $6.49',   per: '60g → $0.78 · 104 kcal · 7g prot' },
  cheddar:        { name: 'Cheddar (Agropur Grand Aged 2yr)', cat: 'lacteo', per100: 2.50, kc: 400, carb: 1.3, fib: 0, prot: 25, fat: 33, pack: '400g · $10.00', per: '20g → $0.50 · 80 kcal' },
  'goat-yogurt':  { name: 'Goat yogurt',  cat: 'lacteo', per100: 0.57,  kc: 81, carb: 4.5, fib: 0, prot: 5.1, fat: 3.4, pack: '750 g · $4.29',             per: '120g → $0.68 · 6.1g prot' },
  'cow-yogurt':   { name: 'Whole cow yogurt', cat: 'lacteo', per100: 0.389, kc: 69, carb: 4.7, fib: 0, prot: 3.4, fat: 4, pack: '1.8 kg · $7.00', per: '150g → $0.58 · 4.1g prot' },
  'greek-yogurt':  { name: 'Greek yogurt 5% plain (Skotidakis)', cat: 'lacteo', per100: 0.515, kc: 97, carb: 3.9, fib: 0, prot: 8.7, fat: 5, brand: 'Skotidakis', store: 'Costco', pack: '1.36 kg (Costco) · $7.00', per: '150g → $0.77 · 146 kcal · 13g prot', est: true },
  'sheep-yogurt':   { name: 'Sheep yogurt (Ovino)', cat: 'lacteo', per100: 0.588, kc: 103, carb: 5, fib: 0, prot: 5.7, fat: 6.3, brand: 'Ovino', store: 'Costco', pack: '1.36 kg (Costco) · $8.00', per: '150g → $0.88 · 155 kcal · 8.6g prot', est: true },
  kefir:          { name: 'Whole kefir',         cat: 'lacteo', per100: 0.50,  kc: 60, carb: 4.5, fib: 0,  prot: 3.5, fat: 3.5, pack: '2kg · $10.00',  per: '150ml → $0.75 · 90 kcal' },
  'sour-cream':   { name: 'Sour cream',      cat: 'lacteo', per100: 0.70, kc: 190, carb: 4.6, fib: 0, prot: 2,  fat: 19, pack: '500 ml · $3.49',  per: '40g → $0.28 · 76 kcal' },
  butter:    { name: 'Butter',     cat: 'lacteo', per100: 1.958, kc: 717, carb: 0.1, fib: 0, prot: 0.9, fat: 81, pack: '454g · $8.89',   per: '25g → $0.49' },
  nachos:         { name: 'Nachos',          cat: 'lacteo', per100: 1.83, kc: 500, carb: 63, prot: 7, fat: 25, fib: 4.5, pack: '240 g · $4.39',   per: '40g → $0.73 · 200 kcal' },

  // OTROS
  // Oculto en Ingredientes (usa EVOO). Sigue definido solo para que un plato guardado con la clave antigua no se rompa.
  'olive-oil':           { name: 'Olive oil (legacy, same as EVOO)', cat: 'otro', hideInTable: true, flat: 0, kcf: 120, protf: 0, carbf: 0, fatf: 14, pack: 'already bought — $0, kcal counted', per: '1 tbsp → $0 · 120 kcal · 14g fat' },
  evoo:             { name: 'EVOO',              cat: 'otro', perML: 0,    kcml: 9, carbml: 0, protml: 0, fatml: 1, pack: 'already bought — $0, kcal counted', per: '20ml → $0 · 180 kcal · 20g grasa' },
  'coconut-oil':    { name: 'Organic virgin coconut oil (Costco)', cat: 'otro', per100: 1.022, kc: 892, carb: 0, fib: 0, prot: 0, fat: 99.5, pack: '2.3 kg (Costco) · $23.50', per: '15g → $0.15 · 134 kcal', organic: true },
  'beef-suet':             { name: 'Beef Suet',        cat: 'otro', per100: 1.768, kc: 895, carb: 0, fib: 0, prot: 0, fat: 99.5, pack: '2.2lb · $17.64',  per: '15g → $0.27' },
  cinnamon:           { name: 'Cinnamon',           cat: 'otro', flat: 0.05, kcf: 5, carbf: 1.6, fibf: 1,  pack: 'spice',          per: 'use → $0.05', est: true },
  'dark-chocolate':{ name: 'Dark chocolate (chips)', cat: 'otro', per100: 3.00, kc: 550, carb: 60, prot: 6, fat: 32, fib: 10.9, gi: 23, pack: 'estimate',   per: '20g → $0.60', est: true },
  lime:             { name: 'Lime',             cat: 'otro', perUnit: 1.00, kcu: 20, carbu: 7, fibu: 1.9, protu: 0.5, fatu: 0.1, pack: 'ea · $1.00',    per: '½ → $0.50' },
  lemon:            { name: 'Lemon',            cat: 'otro', perUnit: 1.00, kcu: 17, carbu: 5.4, fibu: 1.6, protu: 0.5, fatu: 0.1, pack: 'ea · $1.00',    per: '½ → $0.50' },
  celery:             { name: 'Celery',             cat: 'otro', perServing: 0.45, kcs: 8, carbs: 1.8, prots: 0.4, fats: 0.1, fibs: 0.9, pack: 'ea · $4.49',  per: '~$0.45/serving' },
  'sourdough-loaf':              { name: 'Sourdough bread (loaf)',    cat: 'otro', perUnit: 6.50, kcu: 0, pack: 'loaf · $6–7',   per: '~260 kcal/100g' },
  mushrooms:            { name: 'Fresh mushrooms (pesticide-free)', cat: 'otro', per100: 1.322, kc: 22, carb: 3.3, prot: 3,  fat: 0.3, fib: 1.0, pack: '227 g · $3.00',   per: '100g → $1.32 · 22 kcal' },
  mussels:       { name: 'Mussels (Canadian Cove Organic)', cat: 'carne', per100: 0.771, kc: 172, fat: 4.5, carb: 7.4, fib: 0, prot: 24, pack: '907 g · $6.99', per: '150g → $1.16 · 258 kcal · 36g prot', organic: true },
  octopus: { name: 'Frozen octopus (Ferma)', cat: 'carne', per100: 1.73,  kc: 82, fat: 1, carb: 2.2, fib: 0,  prot: 14.9, pack: '750 g · $12.99',    per: '150g → $2.60 · 123 kcal · 37g prot' },
  sausages:        { name: 'Sausages (English Bangers)', cat: 'carne', per100: 0.599, kc: 300, carb: 3, prot: 14, fat: 24, pack: '~0.91 kg · $5.45 est (CA$5.99/kg)', per: '150g → $0.90 · 450 kcal · 21g prot' },
  bacon:             { name: 'Bacon (Lifesmart Uncured)',    cat: 'carne', per100: 2.131, kc: 540, carb: 1.4, prot: 37, fat: 42, pack: '375 g · $7.99',       per: '40g → $0.85 · 216 kcal · 15g prot' },
  'ground-pork':   { name: 'Ground pork (Heritage Linton · Eataly)', cat: 'carne', per100: 1.899, kc: 260, carb: 0, fib: 0, prot: 17, fat: 18, pack: 'kg · $18.99 (Eataly)', per: '100g → $1.90 · 260 kcal · 17g prot' },
  'cold-cuts': { name: 'Italian cold cuts (Citterio Panini: capocollo, mortadella, prosciutto cotto)', cat: 'carne', per100: 1.665, kc: 220, carb: 1, prot: 19, fat: 15, pack: '900 g (Costco) · $14.99', per: '40g → $0.67 · 88 kcal — for snacks', brand: 'Citterio', store: 'Costco', est: true },
  'cooked-ham': { name: 'Extra lean cooked ham (Costco)', cat: 'carne', per100: 1.399, kc: 105, carb: 1.5, prot: 19, fat: 2.5, pack: '1 kg (Costco) · $13.99', per: '40g → $0.56 · 42 kcal — for snacks', store: 'Costco', est: true },
  // Added with the snack generator (3 Oct 2026). Macros estimated (est: true) until the label is known.
  salami:       { name: 'Assorted salami (Freybe)', cat: 'carne', per100: 2.132, kc: 400, carb: 1, prot: 22, fat: 33, pack: '3×375 g · $23.99', per: '30g → $0.64 · 120 kcal — for snacks', brand: 'Freybe', est: true },
  vanilla:      { name: 'Vanilla extract', cat: 'otro', flat: 0, kcf: 1, carbf: 0.1, pack: 'already at home', per: 'dash → $0' },
  walnuts:      { name: 'California walnuts (Yupik, Costco Business)', cat: 'fresco', per100: 1.025, kc: 654, carb: 14, prot: 15.2, fat: 65, fib: 6.7, pack: '2 kg (Costco Business) · $20.50', per: '20g → $0.21 · 131 kcal', est: true },
  'ground-flaxseed': { name: 'Organic milled golden flaxseed (CanMar, Costco)', cat: 'fresco', per100: 0.833, kc: 534, carb: 29, prot: 18, fat: 42, fib: 27, fibSol: 9, pack: '1.2 kg (Costco) · $10.00', per: '10g → $0.08 · 53 kcal', est: true },
  'peanut-butter': { name: 'Natural creamy peanut butter (Kirkland, Costco)', cat: 'otro', per100: 0.55, kc: 594, carb: 20, prot: 25, fat: 50, fib: 7, pack: '2×1 kg (Costco) · $11.00', per: '30g → $0.17 · 178 kcal · 7.5g prot', est: true },
  'smoked-salmon': { name: 'Smoked salmon (Costco)', cat: 'carne', per100: 3.426, kc: 117, carb: 0, fib: 0, prot: 18.3, fat: 4.3, pack: '1.08 kg (Costco) · $37.00', per: '50g → $1.71 · 59 kcal', store: 'Costco', est: true },
  // CARNES Y PESCADO — ordenados por precio ascendente
  'ham-hock':               { name: 'Smoked ham hock',                  cat: 'carne', per100: 1.80,  kc: 200, carb: 0, fib: 0, prot: 20, fat: 12, pack: '~700g ea · $4.50 (→ ~250g usable meat)', per: '40g → $0.72 · 80 kcal · 8g prot' },
  'pork-ribs':        { name: 'Pork ribs',                          cat: 'carne', per100: 0.60,  kc: 250, carb: 0, fib: 0, prot: 17, fat: 20, pack: 'kg · $6.00',              per: '100g → $0.60 · 250 kcal · 17g prot' },
  'pork-loin':             { name: 'Pork · Loin (Conestoga, Foodland)',          cat: 'carne', per100: 0.65,  kc: 143, carb: 0, fib: 0, prot: 22, fat: 5,  pack: '~$6.50/kg est.',         per: '150g → $0.98 · 215 kcal · 33g prot', est: true },
  'pork-tenderloin':        { name: 'Pork · Tenderloin (Foodland)',                cat: 'carne', per100: 0.88,  kc: 143, carb: 0, fib: 0, prot: 22, fat: 3,  pack: '$8.80/kg',               per: '150g → $1.32 · 215 kcal · 33g prot' },
  'pork-rib-rack':         { name: 'Pork · Rib Rack Roast (Conestoga)',   cat: 'carne', per100: 0.88,  kc: 220, carb: 0, fib: 0, prot: 19, fat: 15, pack: '$8.80/kg',               per: '150g → $1.32 · 330 kcal · 29g prot' },
  'pork-loin-costco':      { name: 'Pork · Loin Centre & Rib (Costco)',     cat: 'carne', per100: 0.699, kc: 143, carb: 0, fib: 0, prot: 22, fat: 5,  pack: '$6.99/kg (Costco)',       per: '150g → $1.05 · 215 kcal · 33g prot', est: true },
  'pork-tenderloin-costco': { name: 'Pork · Tenderloin (Costco)', cat: 'carne', per100: 0.879, kc: 143, carb: 0, fib: 0, prot: 22, fat: 3,  pack: '$8.79/kg (Costco)',       per: '150g → $1.32 · 215 kcal · 33g prot', est: true },
  'pork-shoulder-costco':    { name: 'Pork · Whole Shoulder Blade (Costco)',   cat: 'carne', per100: 0.759, kc: 253, carb: 0, fib: 0, prot: 17, fat: 20, pack: '$7.59/kg (Costco)',       per: '150g → $1.14 · 380 kcal · 26g prot', est: true },
  'pork-back-ribs-costco':  { name: 'Pork · Back Ribs (Costco)',             cat: 'carne', per100: 1.099, kc: 292, carb: 0, fib: 0, prot: 16, fat: 25, pack: '$10.99/kg (Costco)',      per: '200g → $2.20 · 584 kcal · 32g prot', est: true },
  'pork-side-ribs-costco':  { name: 'Pork · Side Ribs / Spare Ribs (Costco)', cat: 'carne', per100: 0.999, kc: 277, carb: 0, fib: 0, prot: 16, fat: 23, pack: '$9.99/kg (Costco)',       per: '200g → $2.00 · 554 kcal · 32g prot', est: true },
  'beef-liver':            { name: 'Beef liver (Enright Cattle Co.)',         cat: 'carne', per100: 1.651, kc: 135, carb: 3.9, prot: 26, fat: 3.6, pack: '0.6–1.4 lb · $7.49/lb', per: '150g → $2.48 · 202 kcal · 39g prot' },
  cod:                  { name: 'Cod',                                     cat: 'carne', per100: 1.06,  kc: 82, carb: 0, fib: 0,  prot: 17, fat: 0.7, pack: '$10.60/kg',              per: '200g → $2.12 · 164 kcal · 34g prot' },
  lamb:                     { name: 'Lamb',                                     cat: 'carne', per100: 1.982, kc: 209, carb: 0, fib: 0, prot: 25, fat: 12, pack: '$19.82/kg',            per: '150g → $2.97 · 314 kcal · 38g prot' },
  'ground-beef':           { name: 'Ground beef (premium)',               cat: 'carne', per100: 2.423, kc: 254, carb: 0, fib: 0, prot: 17, fat: 20, pack: '$10.99/lb ($24.23/kg)',  per: '150g → $3.63 · 381 kcal · 26g prot' },
  // Semana 12 (astringente/diarrea) — a peticion del usuario ("el rancho o
  // el estofado de ternera" son lo que mas le quita la diarrea). $15.29/lb,
  // valores nutricionales estimados (corte para guisar tipo chuck, sin dato
  // de paquete concreto).
  'stew-beef':         { name: 'Stew beef',             cat: 'carne', per100: 3.37,  kc: 220, carb: 0, fib: 0, prot: 21, fat: 13, pack: '$15.29/lb ($33.71/kg)',  per: '150g → $5.06 · 330 kcal · 32g prot', est: true },
  'chicken-leg-generic':   { name: 'Chicken · Leg (generic)',                   cat: 'carne', per100: 0.88,  kc: 172, carb: 0, fib: 0, prot: 18, fat: 11, pack: '$8.80/kg',               per: '250g → $2.20 · 430 kcal · 45g prot' },
  'turkey-drumstick':       { name: 'Turkey · Drumstick (generic)', cat: 'carne', per100: 0.88,  kc: 159, carb: 0, fib: 0, prot: 20, fat: 8,  pack: '$8.80/kg',               per: '200g → $1.76 · 318 kcal · 40g prot' },
  'chicken-leg':           { name: 'Chicken · Whole leg (Beretta)',             cat: 'carne', per100: 1.10,  kc: 172, carb: 0, fib: 0, prot: 18, fat: 11, pack: '$11.00/kg',              per: '250g → $2.75 · 430 kcal · 45g prot' },
  'chicken-drumstick':          { name: 'Chicken · Drumstick (Beretta)',       cat: 'carne', per100: 1.10,  kc: 172, carb: 0, fib: 0, prot: 18, fat: 11, pack: '$11.00/kg',              per: '120g → $1.32 · 206 kcal · 22g prot' },
  'chicken-thigh-foodland':        { name: 'Chicken · Bone-in thigh (Foodland AC)',   cat: 'carne', per100: 1.387, kc: 177, carb: 0, fib: 0, prot: 18, fat: 12, pack: '$13.87/kg',             per: '150g → $2.08 · 266 kcal · 27g prot' },
  'chicken-thigh-beretta':    { name: 'Chicken · Bone-in thigh (Beretta)',       cat: 'carne', per100: 1.751, kc: 177, carb: 0, fib: 0, prot: 18, fat: 12, pack: '$17.51/kg',             per: '150g → $2.63 · 266 kcal · 27g prot' },
  'chicken-drumstick-farmboy':  { name: 'Chicken · Organic drumstick (Farm Boy)',         cat: 'carne', per100: 1.819, kc: 172, carb: 0, fib: 0, prot: 18, fat: 11, pack: '$18.19/kg',             per: '120g → $2.18 · 206 kcal · 22g prot', organic: true },
  'chicken-thigh-farmboy':    { name: 'Chicken · Organic thigh (Farm Boy)',     cat: 'carne', per100: 1.939, kc: 177, carb: 0, fib: 0, prot: 18, fat: 12, pack: '$19.39/kg',             per: '150g → $2.91 · 266 kcal · 27g prot', organic: true },
  'chicken-thigh-boneless': { name: 'Chicken · Boneless thigh (Foodland)',   cat: 'carne', per100: 2.379, kc: 180, carb: 0, fib: 0, prot: 19, fat: 12, pack: '$23.79/kg',             per: '120g → $2.85 · 216 kcal · 23g prot' },
  'chicken-breast':          { name: 'Chicken · Boneless breast (Kirkland Signature)', cat: 'carne', per100: 1.50, kc: 120, carb: 0, fib: 0, prot: 22, fat: 2.6, store: 'Costco', packQty: 2.2, packUnit: 'kg', packPrice: 33, pack: '~2.2 kg (Costco) · ~$33.00 ($15/kg)', per: '150g → $2.25 · 180 kcal · 33g prot', est: true },
  'chicken-breast-organic':  { name: 'Chicken · Organic breast',                    cat: 'carne', per100: 2.399, kc: 120, carb: 0, fib: 0, prot: 22, fat: 2.6, pack: '$23.99/kg',            per: '120g → $2.88 · 144 kcal · 26g prot', organic: true, est: true },
  'chicken-drumstick-generic':        { name: 'Chicken · Drumstick (generic)',                cat: 'carne', per100: 0.699, kc: 172, carb: 0, fib: 0, prot: 18, fat: 11, pack: '$6.99/kg',              per: '120g → $0.84 · 206 kcal · 22g prot', est: true },
  'chicken-drumstick-organic':{ name: 'Chicken · Organic drumstick',                  cat: 'carne', per100: 1.199, kc: 172, carb: 0, fib: 0, prot: 18, fat: 11, pack: '$11.99/kg',             per: '120g → $1.44 · 206 kcal · 22g prot', organic: true, est: true },
  'chicken-wings':           { name: 'Chicken · Wings',                      cat: 'carne', per100: 1.099, kc: 203, carb: 0, fib: 0, prot: 17.5, fat: 12.9,  pack: '$10.99/kg',             per: '150g → $1.65 · 305 kcal · 45g prot', est: true },
  'chicken-wings-organic':   { name: 'Chicken · Organic wings',            cat: 'carne', per100: 1.699, kc: 203, carb: 0, fib: 0, prot: 17.5, fat: 12.9,  pack: '$16.99/kg',             per: '150g → $2.55 · 305 kcal · 45g prot', organic: true, est: true },
  'whole-chicken-organic':   { name: 'Organic whole chicken',                       cat: 'carne', per100: 1.199, kc: 215, carb: 0, fib: 0, prot: 18, fat: 15, pack: '$11.99/kg',             per: '250g → $3.00 · 538 kcal · 45g prot', organic: true, est: true },
  cabbage:            { name: 'Cabbage',                   cat: 'fresco', per100: 0.21, kc: 25, carb: 5.8, prot: 1.3, fat: 0.1, fib: 2.5, fibSol: 0.9, pack: '~700g head · $1.49', per: '100g → $0.21 · 25 kcal' },
  kale:     { name: 'Kale',              cat: 'fresco', per100: 1.50, kc: 49, carb: 8.8, prot: 4.3, fat: 0.9, fib: 3.6, fibSol: 0.7, pack: 'bunch ~200g · $2.99', per: '60g → $0.90 · 29 kcal' },
  'hot-dog-buns':   { name: 'Hot dog buns',               cat: 'otro', perUnit: 0.625, kcu: 140, carbu: 25, protu: 4.7, fatu: 2, fibu: 1, pack: '8 ea · $5.00', per: '1 ea → $0.63 · 140 kcal', est: true },
  mustard:          { name: 'Dijon mustard, Irresistibles Traditional (500ml)', cat: 'otro', per100: 0.767, kc: 70, carb: 5.8, prot: 4.4, fat: 4, fib: 3.3, pack: '500 ml · $3.99', per: '10g → $0.08' },
  // mayonesa retirada (6 sep 2026): no hay en casa. Unico plato que la usaba
  // (c-solomillo-patata-mayonesa-limon) ya la cambio por yogur.
  ketchup:          { name: 'Ketchup Heinz Organic Biologique (750ml)',      cat: 'otro', per100: 0.927, kc: 110, carb: 26, fat: 0.1, fib: 0.3, prot: 1.5, pack: '750 ml · $7.99', per: '15g → $0.14 · 17 kcal', organic: true },
  'taco-seasoning': { name: 'Taco seasoning',  cat: 'otro', flat: 0.10,   kcf: 15, carbf: 2.5, protf: 0.3, fatf: 0.2, fibf: 0.5, pack: 'estimate',        per: '—', est: true },
  'dried-parsley':          { name: 'Parsley',          cat: 'otro', flat: 0.10,   kcf: 2, carbf: 0.4,  pack: 'estimate',        per: '—', est: true },
  'fresh-parsley': { name: 'Fresh parsley (bunch, for vitamin K1)', cat: 'fresco', per100: 3.333, kc: 36, carb: 6.3, fat: 0.8, prot: 3, fib: 3.3, pack: 'bunch ~60g · $2.00', per: '10g → $0.33 · 4 kcal — rough daily serving for K1', est: true },
  'black-pepper': { name: 'Black pepper',   cat: 'otro', flat: 0.05,   kcf: 2, carbf: 0.5,  pack: 'spice',         per: 'use → $0.05', est: true },
  paprika:         { name: 'Paprika (Kirkland Organic)', cat: 'otro', flat: 0.05, kcf: 3, carbf: 0.8, fibf: 0.5, store: 'Costco', pack: '374 g (Costco) · $11.00', per: '~1.5 g → $0.05', organic: true },
  cumin:           { name: 'Cumin',            cat: 'otro', flat: 0.05,   kcf: 5, carbf: 0.6, protf: 0.2, fatf: 0.3,  pack: 'spice',         per: 'use → $0.05', est: true },
  salt:              { name: 'Salt',                cat: 'otro', flat: 0.02,   kcf: 0, carbf: 0,  pack: 'spice',         per: 'use → $0.02', est: true },
  // 6 sep 2026: agua para hidratar la masa harina (tortillas) -- antes no
  // se guardaba en ningun sitio (gratis, sin kcal), asi que "a ojo" era la
  // unica opcion real y ni Batch ni Compra decian cuanta hacia falta.
  water:             { name: 'Water',                cat: 'otro', per100: 0,    kc: 0, carb: 0,   prot: 0, fat: 0, fib: 0, pack: 'tap', per: 'free' },
  cocoa:            { name: 'Pure cocoa powder', cat: 'otro', per100: 4.00, kc: 350, carb: 58, prot: 20, fat: 12, fib: 30, gi: 20, pack: '225g · $9.00', per: '15g → $0.60 · 53 kcal' },
  garlic:              { name: 'Garlic',              cat: 'otro', flat: 0.10,   kcf: 5, carbf: 1, protf: 0.2,  pack: 'estimate',        per: 'use → $0.10', est: true },
  'butternut-squash': { name: 'Squash butternut', cat: 'fresco', per100: 0.441, kc: 45, carb: 11.7, prot: 1.0, fat: 0.1, fib: 2.0, fibSol: 1.0, pack: '2 lb (907g) · $4.00', per: '150g → $0.66 · 68 kcal' },
  zucchini:         { name: 'Zucchini', cat: 'fresco', per100: 0.661, kc: 17, carb: 3.1, prot: 1.2, fat: 0.3, fib: 1.0, fibSol: 0.4, pack: '~227g · $1.50 (0.5 lbs)', per: '150g → $0.99 · 26 kcal' },
  radishes:          { name: 'Radishes',          cat: 'fresco', per100: 0.664, kc: 16, carb: 3.4, prot: 0.7, fat: 0.1, fib: 1.6, pack: '450g · $2.99', per: '60g → $0.40 · 10 kcal' },
  'white-wine':    { name: 'White wine (cooking)', cat: 'otro', perML: 0.012, kcml: 0.83, carbml: 0.026, protml: 0.001, pack: '1 L · $12.00', per: '100ml → $1.20 · 83 kcal' },
  'bay-leaves':           { name: 'Bay leaves',    cat: 'otro', flat: 0.10,   kcf: 1, carbf: 0.2,  pack: 'spice',         per: 'use → $0.10', est: true },
  apple:          { name: 'Apple',           cat: 'fresco', perUnit: 1.20, kcu: 95, carbu: 25, protu: 0.5, fatu: 0.3, fibu: 4, fibSolu: 0.9, gi: 36, pack: 'ea · $1.20', per: '1 ea → $1.20 · 95 kcal' },
  // Semana 12 (astringente) — sin piel ni fibra insoluble de la manzana
  // cruda (fib baja de 4g/ud a ~1.2g/100g, sobre todo soluble/pectina).
  // Formato vasitos (tipo Mott's), sin azucar añadido.
  applesauce:{ name: 'Applesauce (unsweetened)', cat: 'fresco', per100: 0.56, kc: 50, carb: 12, prot: 0.2, fat: 0.1, fib: 1.2, fibSol: 0.9, gi: 40, pack: 'Lsm bio Unsweetened Apple Sauce 620ml · $3.49', per: '150g → $0.84 · 75 kcal', est: true }, // precio real confirmado por el usuario; kcal/macros siguen siendo estimados (sin ver la etiqueta)
  quince:        { name: 'Quince (fruit, cooked)', cat: 'fresco', per100: 0.55, kc: 57, carb: 15, prot: 0.4, fat: 0.1, fib: 1.9, fibSol: 1.2, gi: 35, pack: '~$5.50/kg · season Sep–Nov', per: '150g → $0.83 · 86 kcal — HIGH pectin, boil and DISCARD the water (removes sorbitol)', est: true },
  // packSize/packLabel (6 sep 2026): se vende en docena, no suelto -- la
  // lista de la compra muestra "~N docenas" (decimal) en vez de "49 ud".
  eggs:            { name: 'Eggs',             cat: 'otro', perUnit: 0.367, kcu: 72, carbu: 0.4, fibu: 0, protu: 6, fatu: 5, packSize: 30, packLabel: 'tray', store: 'Costco', pack: '30 eggs (Costco) · $11.00', per: '1 egg → $0.37 · 72 kcal' },
  'eggs-organic':  { name: 'Organic eggs',     cat: 'otro', perUnit: 0.521, kcu: 72, carbu: 0.4, fibu: 0, protu: 6, fatu: 5, packSize: 24, packLabel: 'tray', store: 'Costco', organic: true, pack: '24 eggs (Costco) · $12.50', per: '1 egg → $0.52 · 72 kcal' },
  tahini:           { name: 'Tahini',           cat: 'otro', per100: 5.95, kc: 595, carb: 21, prot: 17, fat: 54, fib: 9.3, pack: '500g · ~$29.75', per: '15g → $0.89 · 89 kcal' },
  'almond-butter':  { name: 'Almond butter (Costco)', cat: 'otro', per100: 1.502, kc: 614, carb: 19, prot: 21, fat: 56, fib: 10.3, pack: '765 g (Costco) · $11.49', per: '20g → $0.30 · 123 kcal', est: true },
  'canned-tomatoes':{ name: 'Cherry / canned tomatoes', cat: 'otro', per100: 0.30, kc: 33, carb: 5.5, prot: 1.6, fat: 0.2, fib: 1.9, pack: 'can · ~$1.50', per: '100g → $0.30 · 33 kcal' },
  vinegar:          { name: 'Vinegar',          cat: 'otro', perML: 0.003, kcml: 0.18, carbml: 0.001, pack: 'jarlla · ~$3.00', per: '15ml → $0.045 · 3 kcal' },
  aioli:           { name: 'Aioli',           cat: 'otro', per100: 8.00, kc: 710, carb: 1.5, prot: 1, fat: 78, fib: 0, pack: 'jar · ~$8.00', per: '20g → $1.60 · 142 kcal' },
  honey:             { name: 'Honey',             cat: 'otro', per100: 2.00, kc: 304, carb: 82, fib: 0.2, prot: 0.3, fat: 0,  gi: 61, pack: 'estimate',        per: '15g → $0.30 · 46 kcal', est: true },
  // 27 sep 2026 — condimentos y básicos para las cocinas del mundo (precios de Julio).
  // Hierbas y especias: precio por ración (~1 g por persona y comida), como el resto de especias.
  oregano:            { name: 'Oregano (dried)',          cat: 'otro', flat: 0.03, kcf: 3, carbf: 0.7, fibf: 0.4, store: 'Costco', pack: '178 g (Costco) · $4.26', per: '~1 g → $0.03' },
  'oregano-greek':    { name: 'Greek oregano (dried)',    cat: 'otro', flat: 0.04, kcf: 3, carbf: 0.7, fibf: 0.4, store: 'Sobeys', pack: '85 g (Sobeys) · $3.00', per: '~1 g → $0.04' },
  thyme:              { name: 'Thyme (dried)',            cat: 'otro', flat: 0.05, kcf: 3, carbf: 0.6, fibf: 0.4, brand: 'Ambrosia', pack: '56 g · $3.00', per: '~1 g → $0.05' },
  mint:               { name: 'Mint (dried)',             cat: 'otro', flat: 0.04, kcf: 3, carbf: 0.5, fibf: 0.3, pack: '56 g · $2.49', per: '~1 g → $0.04' },
  basil:              { name: 'Basil (dried)',            cat: 'otro', flat: 0.06, kcf: 3, carbf: 0.5, fibf: 0.4, pack: '28 g · $1.69', per: '~1 g → $0.06' },
  dill:               { name: 'Dill (dried)',             cat: 'otro', flat: 0.08, kcf: 3, carbf: 0.6, fibf: 0.1, pack: '50 g · $4.00', per: '~1 g → $0.08' },
  cilantro:           { name: 'Cilantro (fresh bunch)',   cat: 'otro', flat: 0.20, kcf: 2, carbf: 0.4, fibf: 0.3, pack: 'bunch · $2.00', per: '~1/10 bunch → $0.20' },
  rosemary:           { name: 'Rosemary (organic, dried)', cat: 'otro', flat: 0.05, kcf: 3, carbf: 0.6, fibf: 0.4, pack: '56 g · $2.69', per: '~1 g → $0.05', organic: true },
  tarragon:           { name: 'Tarragon (dried)',         cat: 'otro', flat: 0.25, kcf: 3, carbf: 0.5, pack: 'small jar · $3.50', per: 'pinch → $0.25', est: true },
  saffron:            { name: 'Saffron (Moulin Rouge)',   cat: 'otro', flat: 0.31, kcf: 0, carbf: 0, store: 'Costco', pack: '10 × 1 g (Costco) · $30.99', per: '~0.1 g → $0.31' },
  nutmeg:             { name: 'Nutmeg',                   cat: 'otro', flat: 0,    kcf: 1, carbf: 0.1, pack: 'already at home', per: 'pinch → $0' },
  zaatar:             { name: "Za'atar (Lebanese)",       cat: 'otro', flat: 0.03, kcf: 8, carbf: 1, protf: 0.3, fatf: 0.4, fibf: 0.5, store: 'No Frills', pack: '454 g (No Frills) · $7.49', per: '~2 g → $0.03' },
  turmeric:           { name: 'Turmeric (Moulin Rouge)',  cat: 'otro', flat: 0.01, kcf: 3, carbf: 0.7, fibf: 0.2, store: 'Costco', pack: '2 kg (Costco) · $12.00', per: '~1 g → $0.01' },
  'cajun-seasoning':  { name: 'Cajun seasoning',          cat: 'otro', flat: 0.05, kcf: 3, carbf: 0.6, pack: 'already at home', per: 'use → $0.05', est: true },
  chipotle:           { name: 'Chipotle',                 cat: 'otro', flat: 0.10, kcf: 5, carbf: 1, fibf: 0.5, pack: 'already at home', per: 'use → $0.10', est: true },
  // Quesos, salsas y otros
  parmesan:           { name: 'Parmesan',                 cat: 'lacteo', per100: 3.70, kc: 431, carb: 3.2, fib: 0, prot: 38, fat: 29, pack: '$37.00/kg', per: '15g → $0.56 · 65 kcal' },
  mozzarella:         { name: 'Mozzarella',               cat: 'lacteo', per100: 1.333, kc: 280, carb: 2.2, fib: 0, prot: 22, fat: 21, packQty: 900, packUnit: 'g', packPrice: 12, pack: '900 g (2 × 450 g) · $12.00', per: '30g → $0.40 · 84 kcal' },
  gouda:              { name: 'Gouda',                    cat: 'lacteo', per100: 2.125, kc: 356, carb: 2.2, fib: 0, prot: 25, fat: 27, packQty: 800, packUnit: 'g', packPrice: 17, pack: '800 g · $17.00', per: '25g → $0.53 · 89 kcal' },
  'balsamic-vinegar': { name: 'Balsamic vinegar',         cat: 'otro', perML: 0.008, kcml: 0.88, carbml: 0.17, protml: 0.005, packQty: 500, packUnit: 'ml', packPrice: 4, pack: '500 ml · $4.00', per: '15ml → $0.12 · 13 kcal' },
  worcestershire:     { name: 'Worcestershire sauce (Lea & Perrins)', cat: 'otro', perML: 0.0186, kcml: 0.78, carbml: 0.19, store: 'Food Basics', packQty: 284, packUnit: 'ml', packPrice: 5.29, pack: '284 ml (Food Basics) · $5.29', per: '10ml → $0.19 · 8 kcal' },
  'coconut-milk':     { name: "Coconut milk (Cha's Organic)", cat: 'otro', perML: 0.00494, kcml: 1.97, carbml: 0.03, protml: 0.02, fatml: 0.21, store: 'Costco', packQty: 2430, packUnit: 'ml', packPrice: 12, pack: '6 × 405 ml (Costco) · $12.00', per: '80ml → $0.40 · 158 kcal', organic: true },
  'soy-sauce':        { name: 'Soy sauce',                cat: 'otro', perML: 0.005, kcml: 0.53, carbml: 0.05, protml: 0.08, pack: 'already at home', per: '15ml → $0.08 · 8 kcal', est: true },
  ginger:             { name: 'Ginger (organic, fresh)',  cat: 'otro', per100: 0.754, kc: 80, carb: 18, fib: 2, prot: 1.8, fat: 0.8, store: 'Costco', packQty: 794, packUnit: 'g', packPrice: 5.99, pack: '794 g (Costco) · $5.99', per: '6g → $0.05', organic: true, est: true },
  // 28 sep 2026 — cenas de cita (Date night). Precios de Julio; los marcados est: true son aproximados.
  'ravioli-spinach':  { dateOnly: true, name: 'Ravioli, spinach & cheese (Kirkland Organic)', cat: 'base', per100: 1.603, kc: 240, prot: 11, fat: 8, carb: 31, fib: 2, store: 'Costco', packQty: 1248, packUnit: 'g', packPrice: 20, pack: '2 × 624 g (Costco) · $20.00', per: '300g → $4.81', organic: true },
  'ravioli-burrata':  { dateOnly: true, name: 'Ravioli, burrata & lemon zest (Scoiattolo)', cat: 'base', per100: 1.433, kc: 270, prot: 11, fat: 11, carb: 31, fib: 1.5, store: 'Costco', packQty: 907, packUnit: 'g', packPrice: 13, pack: '907 g (Costco) · $13.00', per: '300g → $4.30' },
  pepperoni:          { dateOnly: true, name: 'Pepperoni (Venetian Bold)', cat: 'carne', per100: 1.44, kc: 494, prot: 20, fat: 44, carb: 1.5, fib: 0, store: 'Costco', packQty: 2.5, packUnit: 'kg', packPrice: 36, pack: '2.5 kg (Costco) · $36.00', per: '40g → $0.58' },
  'lasagna-sheets':   { dateOnly: true, name: 'Lasagna sheets (Grisspasta Giardino)', cat: 'base', per100: 0.396, kc: 360, prot: 13, fat: 1.5, carb: 74, fib: 3, store: 'Costco', packQty: 2.27, packUnit: 'kg', packPrice: 9, pack: '2.27 kg (Costco) · $9.00', per: '90g → $0.36' },
  'pasta-dimartino':  { cookYield: 2.5, name: 'Italian pasta, bronze die (Di Martino Organic)', cat: 'base', per100: 0.458, kc: 356, prot: 13, fat: 1.5, carb: 71, fib: 3, store: 'Costco', packQty: 3, packUnit: 'kg', packPrice: 13.73, pack: '6 × 500 g (Costco) · $13.73', per: '125g → $0.57', organic: true },
  striploin:          { dateOnly: true, name: 'Striploin steak (Thomas Farms)', cat: 'carne', per100: 3.918, kc: 187, prot: 23, fat: 11, carb: 0, fib: 0, store: 'Costco', unitGrams: 285, packQty: 1710, packUnit: 'g', packPrice: 67, pack: '6 × 285 g (Costco) · $67.00', per: '1 steak 285g → $11.17' },
  shrimp:             { name: 'Raw shrimp (Diamond Harvest)', cat: 'carne', per100: 1.538, kc: 85, prot: 20, fat: 0.5, carb: 0, fib: 0, store: 'Costco', packQty: 1820, packUnit: 'g', packPrice: 28, pack: '4 × 455 g (Costco) · $28.00', per: '150g → $2.31' },
  'brioche-buns':     { dateOnly: true, name: 'Brioche burger buns', cat: 'base', perUnit: 1.17, kcu: 210, protu: 6, fatu: 5, carbu: 35, fibu: 1, packQty: 6, packUnit: 'unit', packPrice: 7, pack: '6 buns · ~$7.00', per: '1 bun → $1.17', est: true },
  'heavy-cream':      { name: 'Whipping cream 35% (Sealtest)', cat: 'lacteo', perML: 0.007, kcml: 3.4, protml: 0.021, fatml: 0.35, carbml: 0.029, packQty: 1, packUnit: 'L', packPrice: 7, pack: '1 L · $7.00', per: '40ml → $0.28 · 136 kcal' },
  'salmon-fillet':    { name: 'Atlantic salmon fillet', cat: 'carne', per100: 2.2, kc: 208, prot: 20, fat: 13, carb: 0, fib: 0, store: 'Costco', pack: '$22.00/kg (Costco)', per: '180g → $3.96', est: true },
  arborio:            { giComparable: 69, giComparableFood: 'SunRice Arborio, boiled', giReference: 'https://glycemicindex.com/gi-search/', cookYield: 2.8, name: 'Arborio rice (risotto)', cat: 'base', per100: 0.65, kc: 360, prot: 7, fat: 0.6, carb: 79, fib: 1, packQty: 1, packUnit: 'kg', packPrice: 6.5, pack: '1 kg · ~$6.50', per: '100g → $0.65', est: true },
  gnocchi:            { name: 'Potato gnocchi', cat: 'base', per100: 0.8, kc: 180, prot: 4, fat: 0.5, carb: 38, fib: 2, packQty: 500, packUnit: 'g', packPrice: 3.99, pack: '500 g · ~$3.99', per: '300g → $2.39', est: true },
  mascarpone:         { dateOnly: true, name: 'Mascarpone', cat: 'lacteo', per100: 1.366, kc: 429, prot: 4.8, fat: 44, carb: 3.5, fib: 0, packQty: 475, packUnit: 'g', packPrice: 6.49, pack: '475 g · ~$6.49', per: '60g → $0.82', est: true },
  ladyfingers:        { dateOnly: true, name: 'Ladyfingers (savoiardi)', cat: 'otro', per100: 2.245, kc: 390, prot: 8, fat: 4, carb: 80, fib: 1, packQty: 200, packUnit: 'g', packPrice: 4.49, pack: '200 g · ~$4.49', per: '25g → $0.56', est: true },
  'cream-cheese':     { dateOnly: true, name: 'Cream cheese', cat: 'lacteo', per100: 1.553, kc: 342, prot: 6, fat: 34, carb: 4, fib: 0, packQty: 450, packUnit: 'g', packPrice: 6.99, pack: '450 g · ~$6.99', per: '70g → $1.09', est: true },
  'digestive-biscuits': { dateOnly: true, name: 'Digestive biscuits', cat: 'otro', per100: 0.873, kc: 480, prot: 7, fat: 21, carb: 65, fib: 3.5, packQty: 400, packUnit: 'g', packPrice: 3.49, pack: '400 g · ~$3.49', per: '25g → $0.22', est: true },
  espresso:           { dateOnly: true, name: 'Espresso / strong coffee', cat: 'otro', flat: 0.25, kcf: 2, carbf: 0, pack: 'at home', per: 'shot → $0.25', est: true },
  yeast:              { dateOnly: true, name: 'Dry yeast', cat: 'otro', flat: 0.25, kcf: 5, carbf: 0.7, protf: 0.7, pack: 'packet', per: 'use → $0.25', est: true },
  sage:               { name: 'Sage', cat: 'otro', flat: 0.15, kcf: 1, carbf: 0.2, pack: 'small jar', per: 'use → $0.15', est: true },
  // 3 oct 2026 — Costco Business Centre (lejos: de ahí `temporary` en el pimiento). Se cortan en láminas y se congelan → keeps: 'months'.
  'zucchini-costco':  { name: 'Zucchini, sliced & frozen (Costco Business)', cat: 'fresco', per100: 0.315, kc: 17, carb: 3.1, prot: 1.2, fat: 0.3, fib: 1.0, fibSol: 0.4, store: 'Costco Business', keeps: 'months', rotation: 'bulk-veg', packQty: 21, packUnit: 'lb', packPrice: 30, pack: '21 lb (Costco Business) · $30.00', per: '150g → $0.47 · 26 kcal' },
  'mushrooms-costco': { name: 'White sliced mushrooms, frozen (Costco Business)', cat: 'otro', per100: 0.661, kc: 22, carb: 3.3, prot: 3, fat: 0.3, fib: 1.0, store: 'Costco Business', keeps: 'months', packQty: 2.27, packUnit: 'kg', packPrice: 15, pack: '2.27 kg (Costco Business) · $15.00', per: '100g → $0.66 · 22 kcal' },
  'yellow-pepper-costco': { name: 'Sweet peppers yellow/orange, frozen (Costco Business)', cat: 'fresco', per100: 0.247, kc: 27, carb: 6.3, prot: 1, fat: 0.2, fib: 0.9, store: 'Costco Business', keeps: 'months', temporary: true, packQty: 1.13, packUnit: 'kg', packPrice: 2.79, pack: '1.13 kg (Costco Business) · $2.79', per: '100g → $0.25 · 27 kcal' },
  'almonds-costco':   { name: 'Almonds (Costco Business)', cat: 'fresco', per100: 1.133, kc: 579, carb: 21.6, prot: 21.2, fat: 49.9, fib: 12.5, fibSol: 0.9, store: 'Costco Business', keeps: 'months', packQty: 3, packUnit: 'kg', packPrice: 34, pack: '3 kg (Costco Business) · $34.00', per: '20g → $0.23 · 116 kcal' },
  // 3 oct 2026 — verduras a granel del Costco Business que se TURNAN (`rotation`): el congelador no da para todas a la vez, así que
  // mientras haya una del grupo en la despensa las demás no cuentan en las semanas inteligentes (y si no hay ninguna, valen todas).
  // Precios de Uber Eats menos $1.50 (el recargo de la app); la butternut es el precio real de tienda ($5.49, 3.2 kg). La butternut entera aguanta meses fuera del congelador.
  'butternut-squash-costco': { name: 'Butternut squash, whole (Costco Business)', cat: 'fresco', per100: 0.1716, kc: 45, carb: 11.7, prot: 1.0, fat: 0.1, fib: 2.0, fibSol: 1.0, store: 'Costco Business', keeps: 'months', rotation: 'bulk-veg', packQty: 3.2, packUnit: 'kg', packPrice: 5.49, pack: '3.2 kg (Costco Business) · $5.49', per: '150g → $0.26 · 68 kcal' },
  'green-beans-costco': { name: 'Green beans, whole frozen (Costco Business)', cat: 'fresco', per100: 0.2833, kc: 31, carb: 7, prot: 1.8, fat: 0.2, fib: 3.4, store: 'Costco Business', keeps: 'months', rotation: 'bulk-veg', packQty: 7, packUnit: 'kg', packPrice: 19.83, pack: '2 × 3.5 kg (Costco Business) · $19.83', per: '150g → $0.42 · 47 kcal' },
  'green-peas-costco': { name: 'Green peas, frozen 12 kg (Costco Business)', cat: 'fresco', per100: 0.3431, kc: 81, carb: 14, prot: 5.4, fat: 0.4, fib: 5.5, fibSol: 1.2, store: 'Costco Business', keeps: 'months', rotation: 'bulk-veg', packQty: 12, packUnit: 'kg', packPrice: 41.17, pack: '6 × 2 kg (Costco Business) · $41.17', per: '80g → $0.27 · 65 kcal' },
  'mackerel-half-can':  { name: 'Mackerel (½ can)', cat: 'carne', flat: 1.745,  kcf: 150, carbf: 0, protf: 12, fatf: 9, pack: '½ can mackerel 120g', per: '½ can → $1.75 · 150 kcal · 12g prot' },
  'sardines-half-can':  { name: 'Sardines (½ can)', cat: 'carne', flat: 1.145, kcf: 125, carbf: 0, protf: 12, fatf: 6,  pack: '½ can sardines ~100g', per: '½ can → $1.15 · 125 kcal · 12g prot' },
  'sardines-quarter-can': { name: 'Sardines (¼ can)', cat: 'carne', flat: 0.573, kcf: 62, carbf: 0, protf: 6, fatf: 3,   pack: '¼ can sardines ~50g', per: '¼ can → $0.57 · 62 kcal · 6g prot' },
}

export const CAT_LABELS = {
  proteina:'Protein',
  base:    'Bases',
  legumbre:'Legumes',
  fresco:  'Produce & toppings',
  lacteo:  'Dairy & cheese',
  carne:   'Meat & fish',
  otro:    'Other',
}

export const CAT_ORDER = ['proteina', 'base', 'legumbre', 'fresco', 'lacteo', 'carne', 'otro']

// ─── Parte comestible de lo que se compra con hueso ──────────────────────────
// Fracción (0-1) del peso comprado que se come. Las kcal/macros de arriba son
// de la carne cruda SIN hueso (USDA); el precio y las cantidades de los platos
// son del peso con hueso. La app multiplica kcal, macros y fibra por este
// número; el precio no cambia. Cada corte tiene el suyo (un drumstick no pierde
// lo mismo que unas costillas) y se puede corregir en la ficha del ingrediente.
//   · verificado: alitas 54 % (46 % hueso).
//   · drumstick 67 %: ~33 % hueso/cartílago (Health Canada, según el usuario).
//   · el resto: estimación razonable, SIN verificar contra tablas — revisar.
const EDIBLE = {
  'chicken-drumstick': 0.67, 'chicken-drumstick-generic': 0.67, 'chicken-drumstick-farmboy': 0.67, 'chicken-drumstick-organic': 0.67,
  'chicken-thigh-foodland': 0.78, 'chicken-thigh-beretta': 0.78, 'chicken-thigh-farmboy': 0.78,
  'chicken-leg': 0.72, 'chicken-leg-generic': 0.72,                    // muslo + contramuslo
  'chicken-wings': 0.54, 'chicken-wings-organic': 0.54,
  'whole-chicken-organic': 0.68,
  'turkey-drumstick': 0.65,                                            // más hueso y tendones que el de pollo
  'mussels': 0.19,                                                     // en concha: carne cocida ~19 % del peso (mejillón de cultivo, NOAA); las kcal de la ficha son de la carne cocida
  'ham-hock': 0.36,                                                    // la propia nota de la ficha: ~250 g útiles de ~700 g
  'pork-ribs': 0.65, 'pork-side-ribs-costco': 0.65, 'pork-back-ribs-costco': 0.60, 'pork-rib-rack': 0.70,
  'pork-loin-costco': 0.85, 'pork-shoulder-costco': 0.82,              // con hueso
}
for (const [k, v] of Object.entries(EDIBLE)) if (ING[k]) ING[k].edible = v
