import { useState } from "react";
import capsule from "@/assets/v5/caps.webp";
const ingredients = [
  { name: "Opuntia ficus-indica", title: "Opuntia", desc: "Ingrediente vegetal identificado na composição informada.", tone: "olive" },
  { name: "Café verde", title: "Café verde", desc: "Café verde em pó listado no rótulo frontal.", tone: "olive" },
  { name: "Cúrcuma longa", title: "Cúrcuma", desc: "Ingrediente vegetal listado na nova embalagem.", tone: "terra" },
  { name: "Quercetina", title: "Quercetina", desc: "Ingrediente identificado na composição informada.", tone: "blue" },
  { name: "Resveratrol", title: "Resveratrol", desc: "Ingrediente identificado na composição informada.", tone: "blue" },
];
export default function FormulaStory() {
  const [selected, setSelected] = useState(0);
  const item = ingredients[selected];
  return <section className="lv-formula lv-v5-formula" id="por-tras-da-capsula" aria-labelledby="lv-formula-title">
    <div className="lv-formula-inner">
      <div className="lv-v5-formula-media"><img src={capsule} alt="Embalagem de LipoVitta Cápsulas" loading="lazy" decoding="async" /></div>
      <div className="lv-v5-formula-copy"><p className="lv-home-kicker">Conheça a composição</p><h2 id="lv-formula-title">Por trás de<br />cada <em>cápsula.</em></h2>
        <p>Conheça os ingredientes identificados na nova embalagem.</p>
        <div className="lv-formula-tabs" role="group" aria-label="Ingredientes">{ingredients.map((x,i)=><button key={x.name} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)}>{x.title}</button>)}</div>
        <div className="lv-formula-detail" data-tone={item.tone} aria-live="polite" key={item.name}><span className="lv-home-kicker">0{selected+1} / 05</span><h3>{item.name}</h3><p>{item.desc}</p></div>
        <p className="lv-v5-formula-note">Consulte o rótulo da unidade recebida para informações completas e orientação de uso.</p>
      </div>
    </div>
  </section>;
}
