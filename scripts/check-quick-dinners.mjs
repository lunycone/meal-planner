import assert from 'node:assert/strict'
import { quickDinnerIdeas } from '../src/engine/quickDinnerIdeas'
import { diverseBreakfasts } from '../src/lib/breakfastChoices'
import { glycemicCheck, comboAgg } from '../src/engine/calc'
import { dayForPerson, dayTotals, DAY_KEYS } from '../src/lib/mealplan'
import { hasWholeLegumes, hasPasta, hasTag } from '../src/lib/tags'
import useStore, { selectAllIng, selectAllCombos } from '../src/store/useStore'

const memory = new Map()
globalThis.localStorage = { getItem: key => memory.get(key) ?? null, setItem: (key, value) => memory.set(key, value) }
const initial = useStore.getState(), allIng = selectAllIng(initial), allCombos = selectAllCombos(initial)
const persons = initial.profiles.slice(0, 2)
const fixtures = {
  'test-breakfast': { name: 'Breakfast fixture', meals: ['desayuno'], items: [{ k: 'oats', p: { grams: 80 } }, { k: 'eggs', p: { units: 2 } }] },
  'test-lunch': { name: 'Lunch fixture', meals: ['comida'], items: [{ k: 'chicken-breast', p: { grams: 180 } }, { k: 'potato', p: { grams: 200 } }, { k: 'evoo', p: { ml: 10 } }] },
  'test-snack': { name: 'Snack fixture', meals: ['merienda'], items: [{ k: 'banana', p: { grams: 120 } }, { k: 'greek-yogurt', p: { grams: 200 } }] },
}
const catalog = { ...allCombos, ...fixtures }
const meal = recipeKey => ({ type: 'desayuno', recipeKey })
const week = { 'jue-desayuno': meal('test-breakfast'), 'jue-comida': meal('test-lunch'), 'jue-merienda': meal('test-snack'), 'vie-cena': meal('unrelated-dinner') }
const args = { allIng, allCombos: catalog, persons, days: ['jue'], dayKey: 'jue', week }
const before = JSON.stringify({ args, state: useStore.getState() })
const started = performance.now(), ideas = quickDinnerIdeas(args)
assert(ideas.length >= 3, 'There should be several quick dinner ideas with the default catalog')
assert.equal(JSON.stringify({ args, state: useStore.getState() }), before, 'Generating must not mutate input or save anything')
assert.equal(new Set(ideas.map(r => r.id)).size, ideas.length)
for (const idea of ideas) {
  assert(idea.minutes > 0 && idea.minutes <= 15)
  assert(!hasWholeLegumes(idea.recipe, allIng))
  assert(!hasPasta(idea.recipe, allIng))
  assert(idea.recipe.items.every(i => allIng[i.k] && !hasTag(i.k, 'red-meat', allIng) && i.k !== 'tahini'))
  assert(idea.recipe.recipeSteps.length > 0)
  for (const p of persons) {
    assert(idea.recipes[p.id]?.items.length)
    const proposed = { ...dayForPerson(week, 'jue', p.id), cena: meal('__preview') }
    const served = dayTotals(proposed, p, DAY_KEYS.indexOf('jue'), allIng, { ...catalog, __preview: idea.recipe }).resolved.cena
    assert.deepEqual(idea.recipes[p.id].items, served.items)
  }
}
const first = diverseBreakfasts(ideas), second = diverseBreakfasts(ideas, first.map(r => r.id))
assert.equal(first.length, 3)
assert(second.length > 0 && second.every(r => !first.some(f => f.id === r.id)))
const fridayPreview = quickDinnerIdeas({ ...args, days: ['jue', 'vie'], dayKey: 'vie' })
assert(fridayPreview.length)
for (const idea of fridayPreview) for (const p of persons) {
  const proposed = { ...dayForPerson(week, 'vie', p.id), cena: meal('__friday') }
  assert.deepEqual(idea.recipes[p.id].items, dayTotals(proposed, p, DAY_KEYS.indexOf('vie'), allIng, { ...catalog, __friday: idea.recipe }).resolved.cena.items)
}
const removed = ideas[0].recipe.items[0].k
const without = { ...allIng }; delete without[removed]
assert(quickDinnerIdeas({ ...args, allIng: without }).every(r => r.recipe.items.every(i => i.k !== removed)))
const incomplete = quickDinnerIdeas({ ...args, week: {} })
assert(incomplete.length && incomplete.every(r => r.notes.some(n => /not fully planned/i.test(n))))
const unpricedEggs = { ...allIng, eggs: { ...allIng.eggs, perUnit: undefined } }
const unpriced = quickDinnerIdeas({ ...args, allIng: unpricedEggs }).filter(r => r.recipe.items.some(i => i.k === 'eggs'))
assert(unpriced.length && unpriced.every(r => r.unpriced.includes('eggs') && r.notes.some(n => /Price incomplete/.test(n))))
const changedIngredient = { ...allIng, eggs: { ...allIng.eggs, name: 'Stevia eggs' } }
assert(quickDinnerIdeas({ ...args, allIng: changedIngredient }).every(r => r.recipe.items.every(i => i.k !== 'eggs')))
assert.deepEqual(quickDinnerIdeas({ ...args, allIng: {} }), [])
assert.deepEqual(quickDinnerIdeas({ ...args, persons: [] }), [])
assert.deepEqual(quickDinnerIdeas({ ...args, days: [] }), [])
const abundant = Object.fromEntries(Object.keys(allIng).map(k => [k, 1e6]))
assert(quickDinnerIdeas({ ...args, stock: abundant }).every(r => r.coverage === 1))

// Validate the strict filter on each actually served dinner across every selected day.
const verifiedIng = Object.fromEntries(Object.entries(allIng).map(([k, ing]) => [k, { ...ing, gi: 0 }]))
const greenArgs = { ...args, allIng: verifiedIng, days: ['jue', 'vie'], onlyGreen: true }
const strict = quickDinnerIdeas(greenArgs)
assert(strict.length, 'The strict filter must return verified options when the data support them')
for (const idea of strict) for (const dk of greenArgs.days) for (const p of persons.filter(p => p.pcos)) {
  const day = { ...dayForPerson(week, dk, p.id), cena: meal('__idea') }
  const served = dayTotals(day, p, DAY_KEYS.indexOf(dk), verifiedIng, { ...catalog, __idea: idea.recipe }).resolved.cena
  assert.equal(glycemicCheck(served, verifiedIng, 'cena').status, 'within')
}

// Compare the preview with the real planner after applying, without double scaling.
const wk = '2026-W48', selected = ideas[0]
useStore.setState({ weekPlan: { [wk]: week } })
let writes = 0
const off = useStore.subscribe(() => writes++)
useStore.getState().applyDinnerIdea(wk, ['jue'], selected.recipe)
off()
assert.equal(writes, 1, 'Apply must persist the recipe and selected slots atomically')
let saved = useStore.getState(), plan = saved.weekPlan[wk]
for (const key of Object.keys(week)) assert.deepEqual(plan[key], week[key], `Unrelated slot changed: ${key}`)
assert(!plan['jue-cena'].byPerson, 'Dinner should use one shared base recipe')
const recipeKey = plan['jue-cena'].recipeKey
const savedCombos = { ...selectAllCombos(saved), ...fixtures }
assert(savedCombos[recipeKey].recipeSteps.length)
for (const p of persons) {
  const served = dayTotals(dayForPerson(plan, 'jue', p.id), p, DAY_KEYS.indexOf('jue'), allIng, savedCombos).resolved.cena
  assert.deepEqual(served.items, selected.recipes[p.id].items)
  assert.deepEqual(comboAgg(served, allIng), comboAgg(selected.recipes[p.id], allIng))
}
const count = saved.customCombos.length
useStore.getState().applyDinnerIdea(wk, ['jue', 'vie'], selected.recipe)
saved = useStore.getState(); plan = saved.weekPlan[wk]
assert.equal(saved.customCombos.length, count, 'Reapplying an identical dinner must reuse its recipe')
assert.equal(plan['vie-cena'].recipeKey, recipeKey)
assert.deepEqual(plan['jue-comida'], week['jue-comida'])
console.log(`Verified ${ideas.length} quick dinners in ${Math.round(performance.now() - started)} ms: restrictions, diversity, pantry, strict filter, atomic apply and exact served portions.`)
