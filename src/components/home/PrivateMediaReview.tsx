import { useEffect, useRef, useState } from "react";
import { ReviewRail } from "./ReviewRail";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

type Media = { id: string; title: string; src: string; kind: "image" | "video" | "audio" };
type Group = "cases" | "stories" | "shipping" | "accessories";
const groups: { id: Group; title: string; help: string; accept: string; limit: number }[] = [
  { id: "cases", title: "Mulheres reais. Histórias de autocuidado.", help: "Selecione as seis imagens autorizadas, sem ordem cronológica. Visualização interna; não demonstra efeito do suplemento.", accept: "image/*", limit: 6 },
  { id: "stories", title: "Escute nossas histórias", help: "Selecione os arquivos audiovisuais revisados. Não reproduz áudio automaticamente.", accept: "audio/*,video/*", limit: 5 },
  { id: "shipping", title: "Do nosso estoque até a sua casa", help: "Selecione as três fotografias originais de envio. Verifique a embalagem atualmente comercializada.", accept: "image/*", limit: 3 },
  { id: "accessories", title: "Detalhes da sua rotina", help: "Selecione a fotografia original dos acessórios. Não representa brinde garantido.", accept: "image/*", limit: 1 },
];
const empty = (): Record<Group, Media[]> => ({ cases: [], stories: [], shipping: [], accessories: [] });

// This is a private, local development review surface: no files are uploaded,
// persisted or transmitted, and no customer asset is committed to public Git.
export default function PrivateMediaReview() {
  const [files, setFiles] = useState(empty);
  const urls = useRef<Record<Group, Media[]>>(empty());
  const [active, setActive] = useState<Media | null>(null);
  useEffect(() => () => Object.values(urls.current).flat().forEach(item => URL.revokeObjectURL(item.src)), []);
  function select(group: typeof groups[number], selected: FileList | null) {
    if (!selected?.length) return;
    const items = Array.from(selected).filter(f => group.id === "stories" ? /^(audio|video)\//.test(f.type) : f.type.startsWith("image/")).slice(0, group.limit);
    if (!items.length) return;
    urls.current[group.id].forEach(item => URL.revokeObjectURL(item.src));
    const next = items.map((f, i): Media => ({
      id: group.id + "-" + i,
      title: group.id === "cases" ? "Caso " + (i+1) : group.id === "stories" ? "Relato / vídeo " + (i+1) : group.id === "shipping" ? "Registro de envio " + (i+1) : "Acessórios LipoVitta",
      src: URL.createObjectURL(f), kind: f.type.startsWith("audio/") ? "audio" : f.type.startsWith("video/") ? "video" : "image"
    }));
    urls.current[group.id] = next;
    setFiles(prev => ({ ...prev, [group.id]: next }));
  }
  return <section className="lv-private-review" aria-label="Prévia interna de mídias">
    <div className="lv-private-notice">Revisão local · Mídias não publicadas · Selecione arquivos do seu dispositivo</div>
    {groups.map(group => <div key={group.id} className="lv-stories">
      <div className="lv-stories-shell">
        <p className="lv-home-kicker">LipoVitta · revisão</p><h2>{group.title}</h2><p>{group.help}</p>
        <label className="lv-upload-label">Carregar mídias ({files[group.id].length}/{group.limit})<input type="file" accept={group.accept} multiple={group.limit > 1} onChange={e => select(group, e.target.files)} /></label>
        <ReviewRail label={group.title} items={files[group.id].map(item => ({
          id: item.id,
          content: <button type="button" className="lv-review-card" onClick={() => setActive(item)} aria-label={"Abrir " + item.title}>
            {item.kind === "image" ? <img className="lv-review-image" src={item.src} alt={item.title} loading="lazy" /> : item.kind === "video" ? <video className="lv-review-image" src={item.src} muted playsInline preload="metadata" aria-hidden="true" /> : <div className="lv-audio-tile">▶ &nbsp; Ouvir áudio</div>}
            <span className="lv-media-title">{item.title}</span>
          </button>
        }))} />
      </div>
    </div>)}
    <Dialog open={!!active} onOpenChange={open => { if(!open) setActive(null); }}>
      <DialogContent className="max-w-3xl max-h-[95vh] overflow-auto"><DialogTitle>{active?.title}</DialogTitle><DialogDescription>Revisão local, não destinada à publicação.</DialogDescription>
        {active?.kind === "image" && <img src={active.src} alt={active.title} className="max-h-[75vh] w-full object-contain" />}
        {active?.kind === "video" && <video key={active.id} src={active.src} controls playsInline className="max-h-[75vh] w-full" />}
        {active?.kind === "audio" && <audio key={active.id} src={active.src} controls className="w-full" />}
      </DialogContent>
    </Dialog>
  </section>;
}
