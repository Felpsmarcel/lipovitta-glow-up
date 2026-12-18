import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const faqs = [
  {
    q: "Qual a diferença entre Shot Matinal e Cápsula LipoVitta?",
    a: "O Shot Matinal é uma bebida em pó, disponível em diferentes sabores. A Cápsula LipoVitta reúne os compostos apresentados na seção de ingredientes. Consulte os rótulos para composição e modo de uso.",
  },
  {
    q: "Preciso comprar os dois?",
    a: "Você pode começar por um produto individual. O Protocolo Completo reúne o Shot Matinal e as Cápsulas em uma mesma compra.",
  },
  {
    q: "Tenho diagnóstico de lipedema. Posso usar?",
    a: "Se você tem diagnóstico de lipedema, usa medicamentos ou possui condição específica, converse com seu profissional de saúde antes de usar. O produto não se destina a diagnosticar, tratar, curar ou prevenir doenças.",
  },
  {
    q: "Serve para quem suspeita de lipedema?",
    a: "O LipoVitta não substitui avaliação, diagnóstico ou acompanhamento profissional. Em caso de sintomas ou dúvidas sobre lipedema, procure um profissional de saúde.",
  },
  {
    q: "Como devo usar o LipoVitta?",
    a: "Siga o modo de uso e as informações apresentadas no rótulo de cada produto. Em caso de dúvidas ou condição de saúde específica, consulte um profissional de saúde.",
  },
  {
    q: "Tem glúten ou açúcar?",
    a: "A Cápsula LipoVitta é Sem Glúten. As informações nutricionais completas, incluindo presença de açúcar, estão descritas no rótulo de cada produto. Em caso de dúvida, fale com a gente antes da compra.",
  },
  {
    q: "Posso tomar com outros medicamentos?",
    a: "Se você usa medicamentos, está grávida, amamentando ou possui condição de saúde específica, consulte seu profissional de saúde antes de iniciar o uso.",
  },
  {
    q: "Como funciona a garantia?",
    a: "Você tem garantia de 30 dias conforme as condições informadas na página e no atendimento LipoVitta.",
  },
];


const FAQSection = () => {
  const ref = useScrollAnimation();
  return (
  <section ref={ref} className="py-12 md:py-16" style={{ backgroundColor: "#4667B4" }}>
    <div className="container mx-auto px-4 max-w-3xl">
      <div className="text-center mb-10" data-animate>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-white mb-3">
          Perguntas Frequentes
        </h2>
        <div className="mx-auto h-1 w-20 rounded-full bg-gradient-to-r from-white to-[#9BAE52]" />
      </div>

      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, i) => (
          <AccordionItem
            key={i}
            value={`faq-${i}`}
            className="bg-white rounded-xl border border-[#E8ECF1] px-5 overflow-hidden"
          >
            <AccordionTrigger className="font-sans font-semibold text-base text-left text-[#4667B4] hover:no-underline [&>svg]:text-[#4667B4]">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="font-sans font-normal text-base text-[#555] leading-relaxed">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
  );
};

export default FAQSection;
