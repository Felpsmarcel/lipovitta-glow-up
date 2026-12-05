import { useState } from "react";
const ingredients = [
  { name: "Opuntia ficus-indica", desc: "Extrato vegetal listado na composição das cápsulas." },
  { name: "Café verde", desc: "Ingrediente em pó listado na composição das cápsulas." },
  { name: "Cúrcuma longa", desc: "Ingrediente vegetal presente na fórmula informada." },
  { name: "Quercetina", desc: "Ingrediente identificado no rótulo frontal." },
  { name: "Resveratrol", desc: "Ingrediente identificado no rótulo frontal." },
];
export default function FormulaStory() {
  const [selected, setSelected] = useState(0);
  return <section className="lv-formula" id="por-tras-da-capsula" aria-labelledby="lv-formula-title">
    <div className="lv-formula-inner">
      <div><p className="lv-home-kicker">Conheça a composição</p><h2 id="lv-formula-title">Por trás de cada cápsula.</h2><p>Conheça os ingredientes identificados na nova embalagem. Consulte o rótulo da unidade recebida para informações completas e orientação de uso.</p></div>
      <div><div className="lv-formula-tabs" role="group" aria-label="Ingredientes">{ingredients.map((x,i)=><button key={x.name} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)}>{x.name}</button>)}</div>
      <div className="lv-formula-detail" aria-live="polite"><h3>{ingredients[selected].name}</h3><p>{ingredients[selected].desc}</p></div></div>
    </div>
  </section>;
}
