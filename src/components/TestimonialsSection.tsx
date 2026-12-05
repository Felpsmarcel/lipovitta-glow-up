import { useState } from "react";
import { ReviewRail } from "@/components/home/ReviewRail";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import desinchar from "@/assets/testimonials/desinchar.jpg?w=480;960&format=avif;webp;jpg&as=picture";
import pesoPernas from "@/assets/testimonials/peso-pernas.jpg?w=480;960&format=avif;webp;jpg&as=picture";
import inflamacaoAsset from "@/assets/testimonials/inflamacao.png.asset.json";
import { assetUrl } from "@/lib/assetUrl";
const inflamacao = assetUrl(inflamacaoAsset.url);
import corpoPedindoAjuda from "@/assets/testimonials/corpo-pedindo-ajuda.jpg?w=480;960&format=avif;webp;jpg&as=picture";
import peleMelhora from "@/assets/testimonials/pele-melhora.jpg?w=480;960&format=avif;webp;jpg&as=picture";
import naoEraEsforco from "@/assets/testimonials/nao-era-esforco.jpg?w=480;960&format=avif;webp;jpg&as=picture";


type TestimonialItem =
  | { kind: "picture"; picture: typeof desinchar; alt: string }
  | { kind: "url"; url: string; alt: string };

const testimonials: TestimonialItem[] = [
  { kind: "picture", picture: desinchar, alt: "Registro de cliente — material em revisão" },
  { kind: "picture", picture: pesoPernas, alt: "Registro de cliente — material em revisão" },
  { kind: "url", url: inflamacao, alt: "Registro de cliente — material em revisão" },
  { kind: "picture", picture: corpoPedindoAjuda, alt: "Registro de cliente — material em revisão" },
  { kind: "picture", picture: peleMelhora, alt: "Registro de cliente — material em revisão" },
  { kind: "picture", picture: naoEraEsforco, alt: "Registro de cliente — material em revisão" },
];


export default function TestimonialsSection() {
  const [active, setActive] = useState<TestimonialItem | null>(null);
  // Editorial gate: existing screenshots require review of claims and personal data.
  const showReview = import.meta.env.DEV && new URLSearchParams(window.location.search).get("revisao-depoimentos") === "1";
  const renderImage = (item: TestimonialItem, large = false) => item.kind === "url"
    ? <img src={item.url} alt={item.alt} loading="lazy" decoding="async" className={large ? "max-h-[75vh] w-full object-contain" : "lv-review-image"} />
    : <ResponsiveImage picture={item.picture} alt={item.alt} loading="lazy" sizes={large ? "90vw" : "(min-width: 768px) 360px, 80vw"} className={large ? "max-h-[75vh] w-full object-contain" : "lv-review-image"} />;
  // No fabricated quotes or customer counts. These excerpts come from the uploaded video transcript.
  const excerpts = [
    { id: "rotina", content: <blockquote className="lv-review-quote"><span>Experiência compartilhada em vídeo</span><p>“Tem meses que eu estou na academia já, gente.”</p><small>Trecho do relato sobre rotina pessoal. Não demonstra eficácia do suplemento.</small></blockquote> },
    { id: "contexto", content: <blockquote className="lv-review-quote"><span>Experiência compartilhada em vídeo</span><p>“Isso não é milagre.”</p><small>Trecho da mesma cliente, que descreve alimentação e atividade física.</small></blockquote> },
  ];
  return <section id="historias" className="lv-stories" aria-labelledby="lv-stories-title">
    <div className="lv-stories-shell">
      <p className="lv-home-kicker">Histórias de autocuidado</p>
      <h2 id="lv-stories-title">Cada mulher tem sua própria jornada.</h2>
      <p>Experiências pessoais fazem parte da nossa comunidade. Nenhum relato representa garantia de resultado.</p>
      <ReviewRail label="Relatos de autocuidado" items={excerpts} />
      {showReview && <><p className="mt-6 text-sm font-semibold">Prévia editorial interna — não publicar sem revisão.</p>
        <ReviewRail label="Prévia de depoimentos existentes" items={testimonials.map((item,i) => ({id: String(i), content: <button type="button" className="lv-review-card" onClick={() => setActive(item)} aria-label={"Ampliar registro " + (i+1)}>{renderImage(item)}</button>}))} />
        <Dialog open={active !== null} onOpenChange={open => { if (!open) setActive(null); }}>
          <DialogContent className="max-w-3xl max-h-[95vh] overflow-auto"><DialogTitle>Registro de cliente em revisão</DialogTitle><DialogDescription>Prévia interna, sem alegação de eficácia.</DialogDescription>{active && renderImage(active, true)}</DialogContent>
        </Dialog></>}
    </div>
  </section>;
}
