import { comboAgg, ingCost } from '../engine/calc'
import { DAY_KEYS, dayForPerson } from './mealplan'
import { reviewDay } from './reviewWeek'
import { stockAvailable, needAmount } from './needs'
import { packOf } from './packs'
import { hasWholeLegumes } from './tags'

export const trustedSignature = c => JSON.stringify([c.items, c.meals, c.recipeSteps ?? []])

export function rankTrustedMeals({ trusted, allCombos, allIng, persons, week, dayKey, mealType, stock, date }) {
  const available = stockAvailable(stock, allIng, date), index = DAY_KEYS.indexOf(dayKey)
  return Object.entries(trusted).flatMap(([key, saved]) => {
    const combo = allCombos[key]
    if (!combo || !combo.meals?.includes(mealType)) return []
    if (mealType === 'cena' && (hasWholeLegumes(combo, allIng) || /salad|ensalada/i.test(combo.name))) return []
    const changed = saved.signature !== trustedSignature(combo)
    const needs = {}, portions = [], notes = new Set()
    let cost = 0, issues = 0, incomplete = false
    const missing = combo.items.filter(i => !allIng[i.k] || allIng[i.k].pend)
    if (missing.length) return []
    for (const person of persons) {
      const before = dayForPerson(week, dayKey, person.id)
      const baseline = reviewDay({ ...before, [mealType]: null }, person, index, allIng, allCombos)
      const checked = reviewDay({ ...before, [mealType]: { type: 'desayuno', recipeKey: key } }, person, index, allIng, allCombos)
      const served = checked.totals.resolved?.[mealType]
      if (!served) return []
      const agg = comboAgg(served, allIng)
      portions.push({ person, served, agg }); cost += agg.cost
      incomplete ||= checked.totals.planned < 4
      for (const n of checked.issues.filter(n => n.rule !== 'incomplete' && !baseline.issues.some(b => b.rule === n.rule && b.text === n.text))) {
        notes.add(`${person.name}: ${n.text}`); if (n.required) issues++
      }
      for (const i of served.items) {
        const dim = packOf(allIng[i.k])?.dim ?? (i.p.ml != null ? 'ml' : i.p.units != null ? 'unit' : 'g')
        needs[i.k] = (needs[i.k] ?? 0) + needAmount({ qtyByUnit: i.p }, allIng[i.k], { dim })
      }
    }
    const priced = combo.items.every(i => ingCost(i.k,i.p,allIng) > 0 || allIng[i.k]?.flat === 0 || allIng[i.k]?.perML === 0)
    const keys = Object.keys(needs).filter(k => needs[k] > 0)
    const coverage = keys.reduce((s,k) => s + Math.min(1,(available[k] ?? 0)/needs[k]),0)/Math.max(1,keys.length)
    const repeats = DAY_KEYS.filter(d => d !== dayKey && persons.some(p => Object.values(dayForPerson(week,d,p.id)).some(m => m?.recipeKey === key))).length
    return [{ key, combo, changed, cost, priced, coverage, repeats, portions, notes: [...notes], issues, incomplete }]
  }).sort((a,b) => Number(a.changed)-Number(b.changed) || a.issues-b.issues || Number(b.priced)-Number(a.priced) || a.cost-b.cost || b.coverage-a.coverage || a.repeats-b.repeats)
}
