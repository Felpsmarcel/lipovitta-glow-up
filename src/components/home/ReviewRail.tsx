import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export type RailItem = { id: string; content: ReactNode };
export function ReviewRail({ items, label }: { items: RailItem[]; label: string }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(true);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update(); media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const el = viewport.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(el); return () => observer.disconnect();
  }, []);
  function move(direction: number) {
    const el = viewport.current;
    if (!el) return;
    const child = el.firstElementChild as HTMLElement | null;
    const step = (child?.offsetWidth ?? el.clientWidth) + 16;
    const max = el.scrollWidth - el.clientWidth;
    if (direction > 0 && el.scrollLeft >= max - 3) el.scrollTo({ left: 0, behavior: reduceMotion ? "auto" : "smooth" });
    else if (direction < 0 && el.scrollLeft <= 3) el.scrollTo({ left: max, behavior: reduceMotion ? "auto" : "smooth" });
    else el.scrollBy({ left: step * direction, behavior: reduceMotion ? "auto" : "smooth" });
  }
  useEffect(() => {
    if (paused || hovered || focused || !visible || reduceMotion || items.length < 2) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      const el = viewport.current;
      if (!el || el.scrollWidth <= el.clientWidth) return;
      const step = ((el.firstElementChild as HTMLElement | null)?.offsetWidth ?? el.clientWidth) + 16;
      el.scrollTo({ left: el.scrollLeft >= el.scrollWidth - el.clientWidth - 3 ? 0 : el.scrollLeft + step, behavior: "smooth" });
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused, hovered, focused, visible, reduceMotion, items.length]);
  if (!items.length) return null;
  return (
    <div className="lv-review-rail" role="region" aria-label={label}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)} onBlurCapture={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false); }}>
      <div className="lv-rail-controls">
        <button type="button" onClick={() => { setPaused(true); move(-1); }} aria-label="Anterior"><ChevronLeft size={20}/></button>
        <button type="button" onClick={() => setPaused(p => !p)} disabled={reduceMotion} aria-label={paused ? "Retomar movimento" : "Pausar movimento"}>{paused || reduceMotion ? <Play size={18}/> : <Pause size={18}/>}</button>
        <button type="button" onClick={() => { setPaused(true); move(1); }} aria-label="Próximo"><ChevronRight size={20}/></button>
      </div>
      <div ref={viewport} className="lv-rail-track" tabIndex={0} onPointerDown={() => setPaused(true)} onKeyDown={(e) => { if(e.target === e.currentTarget && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { e.preventDefault(); setPaused(true); move(e.key === "ArrowRight" ? 1 : -1); } }}>
        {items.map(item => <div className="lv-rail-item" key={item.id}>{item.content}</div>)}
      </div>
    </div>
  );
}
