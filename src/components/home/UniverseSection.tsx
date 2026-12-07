import accessories from "@/assets/v5/accessories.webp";
export default function UniverseSection() {
  return <section id="universo-lipovitta" className="lv-v5-universe" aria-labelledby="lv-universe-title">
    <div className="lv-v5-universe-inner">
      <div><p className="lv-home-kicker">Universo LipoVitta</p><h2 id="lv-universe-title">Cuidado em<br />cada detalhe.</h2><p>Conheça os acessórios da marca, pensados para acompanhar sua rotina.</p><p className="lv-v5-universe-note">Imagem de acessórios LipoVitta. A disponibilidade e os itens incluídos no pedido dependem da oferta vigente.</p><a href="#precos">Explorar produtos <span aria-hidden="true">→</span></a></div>
      <img src={accessories} alt="Sacola, garrafa, porta-cápsulas e mixer LipoVitta" loading="lazy" decoding="async" />
    </div>
  </section>;
}
