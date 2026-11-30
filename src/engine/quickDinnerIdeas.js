import { comboAgg, glycemicCheck, ingCost } from './calc'
import { DAY_KEYS, DAY_SHORT, dayForPerson } from '../lib/mealplan'
import { reviewDay } from '../lib/reviewWeek'
import { needAmount } from '../lib/needs'
import { packOf } from '../lib/packs'
import { hasWholeLegumes, hasPasta, hasTag } from '../lib/tags'

const grams = (k, n) => ({ k, p: { grams: n } })
const oil = { k: 'evoo', p: { ml: 5 } }
const eggs = { k: 'eggs', p: { units: 2 } }
const bread = grams('sourdough-bread', 80)
const excluded = /tahini|stevia|erythritol|eritritol|xylitol|xilitol|sucralose|sucralosa|aspartame|allulose|monk[ -]fruit|sweetener|edulcorante/i
const signature = recipe => recipe.items.map(i => i.k).sort().join('|')
const label = (key, allIng) => allIng[key]?.name.replace(/\s*\(.*$/, '').trim() ?? key

// Compatible preparations, not arbitrary protein/base permutations. Times are estimates
// for 1–2 people, including chopping; thawing is an explicit prerequisite for raw fish.
function candidates(allIng) {
  const out = []
  const add = (family, name, main, minutes, items, steps, prerequisite = '') => out.push({
    id: family + ':' + signature({ items }), family, name, main, minutes, prerequisite,
    recipe: { name, meals: ['cena'], items, scalableMax: 120, recipeSteps: steps,
      quickDinner: true },
  })
  for (const veg of ['mushrooms', 'zucchini', 'frozen-spinach']) {
    const v = label(veg, allIng)
    const cookVeg = veg === 'frozen-spinach'
      ? 'Heat the frozen spinach in a covered nonstick pan with a splash of water until steaming hot throughout. Uncover and let excess water evaporate.'
      : `Slice the ${v.toLowerCase()} thinly and sauté in a little of the listed EVOO until tender.`
    for (const cheese of ['cheddar', 'feta-cow', 'ricotta']) {
      const c = label(cheese, allIng)
      add('scramble', `${v} & ${c} scrambled eggs`, 'eggs', 12,
        [eggs, grams(veg, 150), grams(cheese, 30), bread, oil],
        [cookVeg, `Beat the eggs, add them to the pan and gently stir until fully set. Fold in the ${c.toLowerCase()}.`, 'Toast the bread while the eggs cook. Serve together; drizzle any remaining listed EVOO over the toast.'])
    }
  }
  for (const herb of ['paprika', 'oregano']) {
    add('tomato-eggs', `${label(herb, allIng)} eggs in tomato sauce`, 'eggs', 15,
      [eggs, grams('passata', 180), grams('feta-cow', 30), bread, oil, { k: herb, p: {} }],
      ['Heat the passata, a little of the EVOO and the seasoning in a wide pan until simmering.', 'Make wells, crack in the eggs and cover. Simmer gently until the whites and yolks are set; keep cooking if needed.', 'Toast the bread alongside. Scatter the feta over the eggs and serve with the toast and remaining listed EVOO.'])
  }
  for (const cheese of ['ricotta', 'feta-cow', 'cheddar']) {
    add('chickpea-pancake', `Mushroom & ${label(cheese, allIng)} chickpea pancake`, 'chickpea-flour', 15,
      [grams('chickpea-flour', 60), grams('mushrooms', 100), grams(cheese, 40), oil],
      ['Whisk the chickpea flour with twice its weight of water until smooth.', 'Slice the mushrooms thinly. Sauté with a little EVOO in a nonstick pan, then set aside.', 'Coat the pan with a little more EVOO. Pour a thin layer of batter and cook until set and golden underneath. Flip and cook through; repeat for remaining batter.', 'Fill with the cooked mushrooms and cheese. Fold and heat briefly. Serve any remaining listed EVOO as a drizzle.'])
  }
  for (const veg of ['zucchini', 'mushrooms']) {
    const v = label(veg, allIng)
    for (const seasoning of ['paprika', 'oregano']) {
      add('shrimp-skillet', `${label(seasoning, allIng)} shrimp & ${v}`, 'shrimp', 15,
        [grams('shrimp', 160), grams(veg, 150), bread, oil, { k: seasoning, p: {} }],
        [`Slice the ${v.toLowerCase()} thinly and sauté in a little EVOO until nearly tender.`, 'Pat the thawed, peeled shrimp dry. Add to the pan with the seasoning and cook, turning, until opaque throughout. Avoid crowding the pan.', 'Toast the bread alongside and serve with the remaining listed EVOO.'],
        'Needs thawed, peeled shrimp; thawing time is extra.')
    }
  }
  for (const fish of ['cod', 'salmon-fillet']) {
    add('fish-skillet', `${label(fish, allIng)} in quick tomato sauce`, fish, 15,
      [grams(fish, 160), grams('passata', 180), bread, oil, { k: 'oregano', p: {} }],
      ['Use thawed, boneless fish pieces no thicker than 2 cm. Warm the passata, oregano and a little EVOO in a wide pan.', 'Add the fish, cover and simmer gently until opaque throughout and flaking easily. Thick pieces take longer; cook through rather than stopping at the estimated time.', 'Toast the bread while the fish cooks. Serve with the sauce and remaining listed EVOO.'],
      'Needs thawed, thin boneless fish; thawing time is extra.')
  }
  for (const veg of ['mushrooms', 'frozen-spinach']) {
    const v = label(veg, allIng)
    add('warm-toast', `Warm ${v} & ricotta toast with smoked salmon`, 'smoked-salmon', 10,
      [grams('smoked-salmon', 80), grams(veg, 120), grams('ricotta', 60), bread, oil],
      [veg === 'frozen-spinach' ? 'Heat the frozen spinach with a splash of water until steaming hot throughout. Let excess water evaporate.' : 'Slice the mushrooms thinly and sauté with a little EVOO until tender.',
        'Toast the bread. Spread with ricotta, then add the hot vegetables and smoked salmon.', 'Warm briefly in the covered pan and serve with any remaining listed EVOO.'])
  }
  return out.filter(c => c.recipe.items.every(i => allIng[i.k] && !allIng[i.k].pend && !excluded.test(i.k + ' ' + allIng[i.k].name)) &&
    !hasWholeLegumes(c.recipe, allIng) && !hasPasta(c.recipe, allIng) && !c.recipe.items.some(i => hasTag(i.k, 'red-meat', allIng)))
}

export function quickDinnerIdeas({ allIng, allCombos, persons, days, dayKey, week = {}, stock = {}, onlyGreen = false }) {
  if (!persons.length || !days.length) return []
  const previewDay = days.includes(dayKey) ? dayKey : days[0]
  const baseline = {}
  for (const p of persons) for (const dk of days) baseline[p.id + dk] = reviewDay({ ...dayForPerson(week, dk, p.id), cena: null }, p, DAY_KEYS.indexOf(dk), allIng, allCombos).issues
  const results = []
  for (const candidate of candidates(allIng)) {
    const { recipe } = candidate
    const catalog = { ...allCombos, __quickDinner: recipe }, notes = new Set(), needs = {}, recipes = {}
    let issues = 0, repeats = 0, verified = true, valid = true, incomplete = false
    const pcosPeople = persons.filter(p => p.pcos)
    for (const p of persons) {
      for (const dk of days) {
        const day = { ...dayForPerson(week, dk, p.id), cena: { type: 'desayuno', recipeKey: '__quickDinner' } }
        const checked = reviewDay(day, p, DAY_KEYS.indexOf(dk), allIng, catalog)
        const resolved = checked.totals.resolved?.cena
        if (!resolved) { valid = false; continue }
        incomplete ||= checked.totals.planned < 4
        if ((pcosPeople.length ? p.pcos : true) && glycemicCheck(resolved, allIng, 'cena').status !== 'within') verified = false
        const added = checked.issues.filter(n => n.rule !== 'incomplete' && !baseline[p.id + dk].some(b => b.rule === n.rule && b.text === n.text))
        issues += added.filter(n => n.required).length
        added.forEach(n => notes.add(`${p.name} · ${DAY_SHORT[DAY_KEYS.indexOf(dk)]}: ${n.text}`))
        if (dk === previewDay) recipes[p.id] = { ...recipe, items: resolved.items }
        for (const { k, p: portion } of resolved.items) {
          if (!Object.keys(portion).length) continue
          const dim = packOf(allIng[k])?.dim ?? (portion.ml != null ? 'ml' : portion.units != null ? 'unit' : 'g')
          needs[k] = (needs[k] ?? 0) + needAmount({ qtyByUnit: portion }, allIng[k], { dim })
        }
      }
      for (const dk of DAY_KEYS.filter(d => !days.includes(d))) {
        const existing = allCombos[dayForPerson(week, dk, p.id).cena?.recipeKey]
        if (existing && signature(existing) === signature(recipe)) repeats++
      }
    }
    if (!valid || (onlyGreen && !verified)) continue
    const keys = Object.keys(needs)
    const coverage = keys.reduce((sum, k) => sum + Math.min(1, Math.max(0, stock[k] ?? 0) / (needs[k] || 1)), 0) / Math.max(1, keys.length)
    const unpriced = recipe.items.filter(i => ingCost(i.k, i.p, allIng) === 0 && allIng[i.k].flat !== 0 && allIng[i.k].perML !== 0).map(i => i.k)
    if (unpriced.length) notes.add('Price incomplete: ' + unpriced.map(k => label(k, allIng)).join(', '))
    if (incomplete) notes.add('The selected days are not fully planned. Portions may change as you add other meals.')
    const reason = `~${candidate.minutes} min · one pan${recipe.items.some(i => i.k === 'sourdough-bread') ? ' + toaster' : ''}. ${coverage === 1 ? 'Measured ingredients covered by your pantry.' : coverage >= 0.7 ? 'Mostly covered by your pantry.' : 'Check pantry quantities.'}`
    results.push({ ...candidate, recipes, notes: [...notes], issues, repeats, coverage, unpriced, previewDay,
      reason: reason + (candidate.prerequisite ? ' ' + candidate.prerequisite : ''),
      cost: persons.reduce((sum, p) => sum + comboAgg(recipes[p.id], allIng).cost, 0) })
  }
  return results.sort((a, b) => a.issues - b.issues || a.repeats - b.repeats || b.coverage - a.coverage || Number(!!a.prerequisite) - Number(!!b.prerequisite) || a.minutes - b.minutes || a.unpriced.length - b.unpriced.length || a.cost - b.cost)
}
