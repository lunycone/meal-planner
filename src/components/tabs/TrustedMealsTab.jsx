import { useMemo, useState } from 'react'
import useStore, { selectAllIng, selectAllCombos } from '../../store/useStore'
import { rankTrustedMeals, trustedSignature } from '../../lib/trustedMeals'
import { DAY_KEYS, MEAL_LABEL, activeProfilesOn, weekKeyOf, fmtMoney } from '../../lib/mealplan'
import { fmtPortion } from '../../engine/calc'
import PlatoSheet from '../meal/PlatoSheet'
import Overlay from '../ui/Overlay'

const EMPTY = {}
function displayItems(items) {
  const merged = new Map()
  for (const {k,p} of items) {
    if (!merged.has(k)) merged.set(k,{k,p:{...p}})
    else for (const [unit,n] of Object.entries(p)) merged.get(k).p[unit] = (merged.get(k).p[unit] ?? 0) + n
  }
  return [...merged.values()]
}
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}` }
export default function TrustedMealsTab() {
  const allIng = useStore(selectAllIng), allCombos = useStore(selectAllCombos)
  const trusted = useStore(s => s.trustedMeals ?? EMPTY), stock = useStore(s => s.stock)
  const plans = useStore(s => s.weekPlan), profiles = useStore(s => s.profiles)
  const trust = useStore(s => s.trustMeal), untrust = useStore(s => s.untrustMeal), setSlots = useStore(s => s.setMealSlots)
  const [dateText,setDate] = useState(today), [meal,setMeal] = useState('comida')
  const [manage,setManage] = useState(false), [query,setQuery] = useState(''), [open,setOpen] = useState(undefined)
  const [selected,setSelected] = useState(null), [notice,setNotice] = useState('')
  const date = useMemo(() => new Date(dateText + 'T12:00:00'),[dateText])
  const wk = weekKeyOf(date), dk = DAY_KEYS[(date.getDay()+6)%7], week = plans[wk] ?? EMPTY
  const persons = activeProfilesOn(profiles,date)
  const ranked = useMemo(() => rankTrustedMeals({trusted,allCombos,allIng,persons,week,dayKey:dk,mealType:meal,stock,date}),[trusted,allCombos,allIng,profiles,week,dk,meal,stock,date])
  const picked = ranked.find(r => r.key === selected)
  const entries = Object.entries(allCombos).filter(([,c]) => c.name.toLowerCase().includes(query.toLowerCase())).sort((a,b)=>a[1].name.localeCompare(b[1].name))
  const count = Object.keys(trusted).filter(k=>allCombos[k]).length
  return <div>
    <div className="mp-page-head"><div className="mp-page-title"><h1>Trusted meals</h1><span>Meals we know we like · {count} saved</span></div>
      <div className="mp-page-tools"><button className="mp-btn mp-btn-glass" onClick={()=>{setManage(!manage);setQuery('')}}>{manage ? 'Back to our meals' : 'Choose dishes'}</button><button className="mp-btn mp-btn-dark" onClick={()=>{setManage(true);setOpen(null)}}>New dish</button></div></div>
    {notice && <p role="status">{notice}</p>}
    {manage ? <>
      <input className="mp-search" aria-label="Search dishes" placeholder="Search dishes…" value={query} onChange={e=>setQuery(e.target.value)} />
      <div className="pl-list" style={{marginTop:16}}>{entries.map(([key,c]) => {
        const on = trusted[key]?.signature === trustedSignature(c)
        return <div key={key} style={{display:'flex',gap:12,padding:12,alignItems:'center',flexWrap:'wrap',borderBottom:'1px solid var(--c-line)'}}>
          <button className="mp-btn mp-btn-glass" style={{flex:1,textAlign:'left'}} onClick={()=>setOpen(key)}>{c.name}</button>
          <button className="mp-btn mp-btn-glass" aria-pressed={on} onClick={()=>on ? untrust(key) : trust(key,c)}>{on ? '✓ Trusted · remove' : 'We like this · save'}</button></div>
      })}</div></> : <>
      <div style={{display:'flex',gap:12,flexWrap:'wrap',marginBottom:18}}><label className="mp-btn mp-btn-glass">Date <input style={{border:0,background:'transparent',font:'inherit'}} type="date" value={dateText} onChange={e=>{if(e.target.value){setDate(e.target.value);setSelected(null);setNotice('')}}} /></label>
        <label className="mp-btn mp-btn-glass">Meal <select style={{border:0,background:'transparent',font:'inherit'}} value={meal} onChange={e=>{setMeal(e.target.value);setSelected(null);setNotice('')}}>{Object.entries(MEAL_LABEL).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label></div>
      {count > 0 && <p className="mp-muted">Affordable choices first, checked against your day. Food cost for {persons.length} people; whole packs may cost more.</p>}
      {!ranked.length && <div className="mp-empty">{count ? 'No saved meals fit this meal slot and your dinner rules.' : 'Save dishes you have tried and like. Nothing is marked as trusted automatically.'}<button className="mp-btn mp-btn-glass" onClick={()=>setManage(true)}>Choose dishes</button></div>}
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,300px),1fr))',gap:16}}>{ranked.map((r,i)=><article className="mp-glass" key={r.key} style={{padding:20,borderRadius:20,display:'flex',flexDirection:'column',gap:12}}>
        {i === 0 && !r.changed && <span className="mp-tag">First to consider</span>}<h3>{r.combo.name}</h3>
        <p className="mp-num">{fmtMoney(r.cost)}{!r.priced && ' · incomplete price'} · {Math.round(r.coverage*100)}% pantry coverage</p>
        <p className="mp-muted">{r.repeats ? `Planned on ${r.repeats} other day${r.repeats===1?'':'s'} this week` : 'Not elsewhere in this week’s plan'}</p>
        {r.changed && <p>Recipe changed since you saved it. Try it again before confirming.</p>}
        {r.notes.length > 0 && <p>{r.notes.length} note{r.notes.length===1?'':'s'} to review</p>}
        <div style={{display:'flex',gap:8,flexWrap:'wrap'}}><button className="mp-btn mp-btn-dark" disabled={!persons.length || r.changed} onClick={()=>setSelected(r.key)}>Add to plan</button><button className="mp-btn mp-btn-glass" onClick={()=>setOpen(r.key)}>Recipe</button>{r.changed && <button className="mp-btn mp-btn-glass" onClick={()=>trust(r.key,r.combo)}>We still like it</button>}<button className="mp-btn mp-btn-glass" onClick={()=>untrust(r.key)}>Remove</button></div>
      </article>)}</div>
    </>}
    {picked && <Overlay onClose={()=>setSelected(null)}><div className="mp-sheet" role="dialog" aria-label="Add trusted meal" onClick={e=>e.stopPropagation()} style={{maxWidth:600,maxHeight:'85dvh',overflowY:'auto',padding:24}}>
      <h2>{picked.combo.name}</h2><p>{dateText} · {MEAL_LABEL[meal]} · {fmtMoney(picked.cost)}{!picked.priced && ' (partial)'}</p>
      {week[dk+'-'+meal] && <p>This replaces the {MEAL_LABEL[meal].toLowerCase()} already planned for this day.</p>}
      {picked.portions.map(({person,served,agg})=><div key={person.id}><h3>{person.name} · {Math.round(agg.kcal)} kcal · {Math.round(agg.prot)} g protein</h3><ul>{displayItems(served.items).map((it,i)=><li key={i}>{allIng[it.k]?.name} · {fmtPortion(it.p)}</li>)}</ul></div>)}
      {picked.incomplete && <p>Other meals are missing. Portions can change as you complete the day.</p>}
      {picked.notes.length > 0 && <ul>{picked.notes.map(n=><li key={n}>{n}</li>)}</ul>}
      <div style={{display:'flex',gap:10}}><button className="mp-btn mp-btn-glass" onClick={()=>setSelected(null)}>Cancel</button><button className="mp-btn mp-btn-dark" onClick={()=>{setSlots(wk,{[dk+'-'+meal]:{type:'desayuno',recipeKey:picked.key}});setNotice(`Added ${picked.combo.name} to ${dateText}.`);setSelected(null)}}>{week[dk+'-'+meal] ? 'Replace this meal' : 'Add this meal'}</button></div>
    </div></Overlay>}
    {open !== undefined && <PlatoSheet key={open ?? 'new'} comboKey={open} onClose={()=>setOpen(undefined)} />}
  </div>
}
