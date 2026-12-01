import assert from 'node:assert/strict'
import useStore, {selectAllIng,selectAllCombos} from '../src/store/useStore'
import {rankTrustedMeals,trustedSignature} from '../src/lib/trustedMeals'
import {dayForPerson,dayTotals} from '../src/lib/mealplan'
const memory=new Map();globalThis.localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)}
const s=useStore.getState(), allIng=selectAllIng(s), allCombos=selectAllCombos(s)
const keys=Object.keys(allCombos).filter(k=>allCombos[k].meals.includes('comida')).slice(0,10)
const stock={eggs:{amount:20,addedAt:new Date().toISOString()}}
useStore.setState({stock,weekPlan:{},trustedMeals:{}})
for(const k of keys)useStore.getState().trustMeal(k,allCombos[k])
const trusted=useStore.getState().trustedMeals
assert.equal(Object.keys(trusted).length,keys.length)
const args={trusted,allCombos,allIng,persons:s.profiles,week:{},dayKey:'lun',mealType:'comida',stock,date:new Date()}
const ranked=rankTrustedMeals(args);assert(ranked.length)
const pick=ranked[0]
useStore.getState().setMealSlots('test',{'lun-comida':{type:'desayuno',recipeKey:pick.key}})
for(const portion of pick.portions){const day=dayForPerson(useStore.getState().weekPlan.test,'lun',portion.person.id);assert.deepEqual(dayTotals(day,portion.person,0,allIng,allCombos).resolved.comida.items,portion.served.items)}
assert.deepEqual(useStore.getState().stock,stock)
assert.deepEqual(useStore.persist.getOptions().partialize(useStore.getState()).trustedMeals,trusted)
const changed={...allCombos,[pick.key]:{...pick.combo,items:pick.combo.items.slice(1)}}
assert.notEqual(trustedSignature(changed[pick.key]),trusted[pick.key].signature)
assert(rankTrustedMeals({...args,allCombos:changed}).find(r=>r.key===pick.key)?.changed)
const deleted={...allCombos};delete deleted[pick.key]
assert(!rankTrustedMeals({...args,allCombos:deleted}).some(r=>r.key===pick.key))
useStore.getState().untrustMeal(pick.key);assert(!useStore.getState().trustedMeals[pick.key]);assert(allCombos[pick.key])
const special={...allCombos,beans:{name:'Beans',meals:['cena'],items:[{k:'romano-beans',p:{grams:200}}]},salad:{name:'Chicken salad',meals:['cena'],items:[{k:'eggs',p:{units:2}}]}}
assert.equal(rankTrustedMeals({...args,mealType:'cena',trusted:Object.fromEntries(['beans','salad'].map(k=>[k,{signature:trustedSignature(special[k])}])),allCombos:special}).length,0)
assert.deepEqual(rankTrustedMeals({...args,trusted:{}}),[])
console.log('Trusted meals: persistence, recipe changes, removal, dinner rules, actual serving preview and pantry preservation verified.')
