import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import { SEOHead } from "@/components/SEOHead";
import { MOVIMENTO_CONFIG, formatMovimentoPrice, getMovimentoCheckoutUrl } from "@/config/movimento";
import logo from "@/assets/logo-lipovitta-institucional.png";


const price = formatMovimentoPrice();

const pillars = [
  { title: "Conhecimento", items: ["1 encontro ao vivo por mês com especialista convidado", "Material complementar em PDF", "Gravações disponíveis enquanto a assinatura estiver ativa"] },
  { title: "Rotina de autocuidado", items: ["Planner mensal de autocuidado", "Checklist semanal de hábitos possíveis", "Conteúdos semanais sobre rotina de autocuidado"] },
  { title: "Autoestima", items: ["Reflexões semanais sobre autoestima", "Atividades mensais sobre imagem corporal e comparação"] },
  { title: "Conexão no WhatsApp", items: ["Grupo oficial com moderação", "Conversas programadas na comunidade", "Enquetes para escolher os próximos temas"] },
  { title: "Benefícios LipoVitta", items: ["Condições exclusivas nos produtos LipoVitta", "Vantagens com parceiros", "Acesso antecipado a lançamentos"] },
];

const experts = [
  ["Suzana", "Gastroenterologista e nutróloga"],
  ["Milena", "Nutricionista"],
  ["Taís", "Fisioterapeuta"],
  ["Déo", "Educador físico"],
  ["Leandro e Marcelo", "Convidados especiais"],
];

const faq = [
  ["Como funciona a cobrança?", `A assinatura custa ${price} por mês, cobrados de forma recorrente no checkout seguro da LipoVitta.`],
  ["Onde acontece a comunidade?", "No WhatsApp. Depois da adesão, você recebe as orientações para entrar no grupo oficial."],
  ["Tem desafio com prazo?", "Não. O Movimento é sobre hábitos contínuos, no seu ritmo, sem cobranças de desempenho."],
  ["Os encontros substituem consulta?", "Não. Os conteúdos são educativos e não substituem acompanhamento com seu profissional de saúde."],
] as const;

function JoinButton({ className = "" }: { className?: string }) {
  const url = getMovimentoCheckoutUrl();
  if (!url) {
    return <Button size="lg" disabled className={className}>Adesão abre em breve</Button>;
  }
  return (
    <Button asChild size="lg" className={className}>
      <a href={url}>Quero fazer parte por {price}/mês</a>
    </Button>
  );
}

export default function Movimento() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOHead
        title={`${MOVIMENTO_CONFIG.name} — comunidade por ${price}/mês`}
        description={`Encontros com especialistas, rotina de autocuidado e uma comunidade LipoVitta no WhatsApp. ${price} por mês.`}
        canonicalUrl="https://lipovitta.site/movimento"
      />
      <header className="border-b border-border">
        <div className="container flex items-center justify-between px-4 py-3">
          <Link to="/" aria-label="Ir para o site LipoVitta"><img src={logo} alt="LipoVitta" className="h-9 w-auto" /></Link>
          <a href="#adesao" className="text-sm font-semibold text-primary">Assinar</a>
        </div>
      </header>

      <main>
        <section className="container grid items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-20">
          <div>
            <p className="font-semibold text-secondary">{MOVIMENTO_CONFIG.name}</p>
            <h1 className="mt-3 font-heading text-4xl leading-tight text-primary md:text-5xl">
              Você não precisa cuidar de si mesma sozinha.
            </h1>
            <p className="mt-5 max-w-prose text-lg text-muted-foreground">
              Informação de qualidade, uma rotina de autocuidado possível e mulheres que entendem o que você vive. O lipedema faz parte da sua história, mas não define quem você é.
            </p>
            <p className="mt-6 text-3xl font-bold text-foreground">{price}<span className="text-base font-normal text-muted-foreground">/mês</span></p>
            <JoinButton className="mt-5 w-full sm:w-auto" />
          </div>
          <div className="flex aspect-[4/5] items-center justify-center rounded-lg bg-muted p-8"><img src={logo} alt="Movimento LipoVitta" className="w-full max-w-sm object-contain" /></div>
        </section>

        <section className="bg-muted/40 py-12 md:py-16">
          <div className="container px-4">
            <h2 className="font-heading text-3xl text-primary">O que você recebe todo mês</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {pillars.map((p) => (
                <div key={p.title} className="border-l-4 border-secondary bg-background p-5">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <ul className="mt-3 space-y-2">
                    {p.items.map((i) => (
                      <li key={i} className="flex gap-2 text-muted-foreground"><Check className="mt-1 h-4 w-4 shrink-0 text-secondary" aria-hidden />{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container px-4 py-12 md:py-16">
          <h2 className="font-heading text-3xl text-primary">Quem conversa com você</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {experts.map(([n, r]) => (
              <li key={n} className="border-t border-border pt-3"><p className="font-semibold">{n}</p><p className="text-sm text-muted-foreground">{r}</p></li>
            ))}
          </ul>
        </section>

        <section className="container max-w-3xl px-4 pb-12">
          <h2 className="font-heading text-3xl text-primary">Dúvidas</h2>
          <dl className="mt-6 space-y-5">
            {faq.map(([q, a]) => (<div key={q}><dt className="font-semibold">{q}</dt><dd className="mt-1 text-muted-foreground">{a}</dd></div>))}
          </dl>
        </section>

        <section id="adesao" className="bg-primary py-12 text-primary-foreground">
          <div className="container px-4 text-center">
            <h2 className="font-heading text-3xl">Faça parte do Movimento</h2>
            <p className="mt-3 text-2xl font-bold">{price}/mês</p>
            <JoinButton className="mt-6 bg-secondary text-secondary-foreground hover:bg-secondary/90" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
