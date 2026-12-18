import { Quote } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const testimonials = [
  {
    name: "Julianna B.",
    quote: "Ontem chegou meu Shot Matinal e o Shot Rush! Estou maravilhada com o sabor! Eu amo frutas cítricas.",
  },
  {
    name: "Patricia L.",
    quote: "Comprei super desacreditada e fiquei impressionada com o sabor. Pela primeira vez usando um shot e achando saboroso.",
  },
];

export default function TestimonialsSection() {
  const sectionRef = useScrollAnimation();

  return (
    <section ref={sectionRef} className="bg-white py-12 md:py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 data-animate className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-lipovitta-blue-dark text-center">
          O que nossas clientes dizem
        </h2>
        <div className="mx-auto mt-4 h-[3px] w-20 rounded-full bg-gradient-to-r from-lipovitta-blue-medium to-lipovitta-green" />
        <p data-animate className="font-display italic text-center text-lg md:text-xl mt-4 mb-10" style={{ color: "#8FAE82" }}>
          Relatos reais sobre sabor e experiência com os produtos.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 max-w-4xl mx-auto">
          {testimonials.map((testimonial) => (
            <figure
              data-animate
              key={testimonial.name}
              className="relative h-full rounded-2xl border border-[#E8ECF1] bg-[#F8FAFD] p-6 md:p-8 shadow-[0_8px_30px_rgba(70,103,180,0.07)]"
            >
              <div className="absolute left-0 top-0 h-1 w-full rounded-t-2xl bg-gradient-to-r from-[#4667B4] to-[#9BAE52]" aria-hidden="true" />
              <Quote size={30} color="#9BAE52" aria-hidden="true" className="mb-5" />
              <blockquote className="font-sans text-base md:text-lg leading-relaxed text-[#333]">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 font-sans text-sm font-semibold text-[#4667B4]">
                — {testimonial.name}
                <span className="mt-1 block text-xs font-normal text-[#666]">Relato sobre o sabor</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
