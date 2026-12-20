import { Link, useLocation } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import IngredientsAccordion, { NutritionAccordion } from "@/components/IngredientsAccordion";
import { PRODUCT_INGREDIENTS } from "@/data/productIngredients";
import { trackCtaClick } from "@/lib/tracking";
import logo from "@/assets/logo-lipovitta.png";
import capsules from "@/assets/capsulas-lipovitta.png";
import tangerine from "@/assets/shot-matinal-tangerina.jpg";
import lemon from "@/assets/shot-matinal-limao.jpg";
import pineapple from "@/assets/shot-matinal-abacaxi.jpg";

const reasons = [
  { title: "Você escolhe entre cápsulas e shots", text: "A linha reúne Cápsulas, Shot Matinal e Shot Rush. São formatos diferentes para você conhecer e escolher conforme suas preferências, sem precisar comprar todos." },
  { title: "A composição pode ser consultada antes da compra", text: "As Cápsulas incluem café verde, cúrcuma, quercetina, trans-resveratrol, Opuntia e fruto do melão. A lista de ingredientes está disponível: uma escolha informada começa por saber o que há no produto.", detail: "ingredients" },
  { title: "As quantidades não ficam só no discurso", text: "A tabela das Cápsulas informa, por porção, 80 mg de cafeína e 130 mg de curcumina, entre outros componentes. Confira os valores e converse com um profissional de saúde sobre a adequação ao seu caso.", detail: "nutrition" },
  { title: "Você sabe quantas porções vêm na embalagem", text: "As tabelas nutricionais das Cápsulas e dos shots indicam 30 porções. Para as Cápsulas, a porção informada é de uma cápsula; para os shots, de um dosador de 5 g. Siga sempre as orientações do rótulo." },
  { title: "O Shot Matinal tem três opções de sabor", text: "Tangerina, Limão ou Abacaxi: você pode conhecer as opções e escolher a que combina com seu paladar. Confira o sabor e a disponibilidade ao finalizar a compra.", detail: "flavors" },
  { title: "O Shot Matinal informa zero açúcares por porção", text: "A tabela nutricional cadastrada para o Shot Matinal informa 0 g de açúcares totais e de açúcares adicionados por porção de 5 g. A composição inclui os edulcorantes stevia e taumatina." },
  { title: "As informações sobre alergênicos estão à vista", text: "Os rótulos cadastrados dos três produtos informam que não contêm glúten. Os shots podem conter leite, soja, ovos e amendoim. Leia essas informações antes de escolher, especialmente se você tiver alergias." },
  { title: "Dá para começar com um produto ou uma combinação", text: "Cápsulas e Shot Matinal podem ser comprados separadamente ou juntos no Protocolo Favorito. Você decide o que faz sentido para sua rotina e seu orçamento; não precisa levar a linha inteira." },
  { title: "Você pode ouvir quem já experimentou", text: "Julianna B. e Patricia L. compartilharam suas experiências com o sabor dos shots. Os relatos abaixo são sobre a experiência pessoal delas, não uma promessa de resultado para outras pessoas." },
  { title: "A escolha fica com você, com informação para decidir", text: "Na seção de ofertas, você encontra os produtos, os preços vigentes e as informações nutricionais. Compare as opções e confira produto, sabor, valor e entrega no checkout antes de concluir seu pedido." },
] as const;

export default function DezMotivos() {
  const { search } = useLocation();
  const offers = { pathname: "/", search, hash: "#precos" };
  const recordClick = (location: string) => trackCtaClick({ location: `dez_motivos_${location}`, label: "Ver ofertas LipoVitta" });

  return (
    <div className="reasons-page">
      <SEOHead title="10 motivos para escolher a LipoVitta" description="Conheça composição, sabores e relatos reais sobre a LipoVitta. Dez motivos para fazer uma escolha informada e consultar as ofertas disponíveis." canonicalUrl="https://lipovitta.site/10-motivos" ogImage={new URL(capsules, "https://lipovitta.site").href} />
      <a className="reasons-skip" href="#leitura">Ir para o conteúdo</a>
      <header className="reasons-header">
        <div className="reasons-shell reasons-nav">
          <Link to={{ pathname: "/", search }} aria-label="LipoVitta — página inicial"><img src={logo} alt="LipoVitta" width="130" height="65" /></Link>
          <Button asChild><Link to={offers} onClick={() => recordClick("cabecalho")}>Ver ofertas <ArrowUpRight aria-hidden="true" /></Link></Button>
        </div>
      </header>
      <main id="leitura">
        <section className="reasons-hero reasons-shell">
          <div className="reasons-intro">
            <p className="reasons-disclosure">Conteúdo da marca · LipoVitta por Clara Caldas</p>
            <h1>10 motivos para escolher a LipoVitta</h1>
            <p className="reasons-lead">Seu cuidado começa com uma escolha informada.</p>
            <p>Composição, sabores e experiências de quem já provou. Um guia para conhecer a linha e decidir o que combina com a sua rotina.</p>
            <Button asChild size="lg"><Link to={offers} onClick={() => recordClick("inicio")}>Ver ofertas LipoVitta <ArrowUpRight aria-hidden="true" /></Link></Button>
            <a href="#motivos" className="reasons-read">Conhecer os 10 motivos <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
          <figure className="reasons-cover">
            <div className="reasons-cover-images">
              <img src={capsules} alt="Embalagem original das Cápsulas LipoVitta" width="500" height="500" loading="eager" />
              <img src={tangerine} alt="Embalagem original do Shot Matinal Tangerina" width="500" height="500" loading="eager" />
            </div>
            <figcaption>Cápsulas & Shot Matinal<span>Conheça os produtos. Escolha no seu tempo.</span></figcaption>
          </figure>
        </section>

        <div className="reasons-context"><p>Não é sobre prometer uma transformação.<br /><strong>É sobre conhecer o que você está escolhendo.</strong></p></div>

        <article id="motivos" className="reasons-article reasons-shell" aria-label="Os dez motivos para escolher LipoVitta">
          <ol className="reasons-list">
            {reasons.map((reason, index) => (
              <li key={reason.title}>
                <span className="reasons-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div className="reasons-copy">
                  <h2>{reason.title}</h2>
                  <p>{reason.text}</p>
                  {"detail" in reason && reason.detail === "ingredients" && <IngredientsAccordion product={PRODUCT_INGREDIENTS.capsulas} className="mt-5" />}
                  {"detail" in reason && reason.detail === "nutrition" && <NutritionAccordion product={PRODUCT_INGREDIENTS.capsulas} className="mt-5" />}
                  {"detail" in reason && reason.detail === "flavors" && <div className="reasons-flavors">{[{ name: "Tangerina", image: tangerine }, { name: "Limão", image: lemon }, { name: "Abacaxi", image: pineapple }].map(flavor => <figure key={flavor.name}><img src={flavor.image} alt={`Shot Matinal LipoVitta sabor ${flavor.name}`} width="220" height="220" loading="lazy" /><figcaption>{flavor.name}</figcaption></figure>)}</div>}
                  {(index === 3 || index === 7) && <Link to={offers} onClick={() => recordClick(`motivo_${index + 1}`)} className="reasons-text-cta">Ver produtos e ofertas <ArrowUpRight size={18} aria-hidden="true" /></Link>}
                </div>
              </li>
            ))}
          </ol>
        </article>

        <TestimonialsSection />
        <section className="reasons-final" aria-labelledby="reasons-final-title">
          <div className="reasons-shell">
            <h2 id="reasons-final-title">Conheceu a linha?<br />Escolha como quer começar.</h2>
            <p>Veja os produtos disponíveis, compare as opções e consulte os preços atuais.</p>
            <Button asChild size="lg"><Link to={offers} onClick={() => recordClick("final")}>Ver ofertas LipoVitta <ArrowUpRight aria-hidden="true" /></Link></Button>
          </div>
        </section>
        <aside className="reasons-note reasons-shell" aria-label="Informações importantes">
          <p>Informações de composição e quantidades: rótulos dos produtos cadastrados pela LipoVitta. Consulte sempre a embalagem do produto que você receber. Relatos pessoais não representam garantia de resultado.</p>
          <p>Este produto não é medicamento. Não substitui uma alimentação equilibrada e não tem finalidade de diagnosticar, tratar, curar ou prevenir doenças. Gestantes, lactantes, crianças, pessoas com doenças ou em uso de medicamentos devem consultar um profissional de saúde antes do uso.</p>
        </aside>
      </main>
      <Footer contactActions />
    </div>
  );
}