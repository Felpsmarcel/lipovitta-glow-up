import { Check } from "lucide-react";
import capsules from "@/assets/capsulas-lipovitta.png";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const checkItems = [
  "Compostos selecionados",
  "Cuidado com a pele",
  "Rotina de bem-estar",
  "Autocuidado diário",
  "Constância nos seus hábitos",
  "Uso simples na rotina",
];

const RoutineSection = () => {
  const sectionRef = useScrollAnimation();

  const scrollToProducts = () => {
    document.getElementById("precos")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="rotina"
      ref={sectionRef}
      className="pt-14 md:pt-20 pb-8 md:pb-12 px-4"
      style={{ background: "#F5F7FA" }}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        {/* Produto original da marca */}
        <div className="flex flex-col items-center" data-animate>
          <img
            src={capsules}
            alt="Embalagem original das Cápsulas LipoVitta"
            width={500}
            height={500}
            loading="lazy"
            className="w-full max-w-[480px] rounded-2xl object-contain bg-white"
          />
        </div>

        {/* Coluna direita — Texto emocional */}
        <div className="flex flex-col gap-5" data-animate>
          <h2
            className="font-display text-3xl md:text-4xl font-medium leading-snug"
            style={{ color: "#4667B4" }}
          >
            Autocuidado começa com informação.
          </h2>

          <p className="font-sans font-normal text-base" style={{ color: "#555", lineHeight: 1.8 }}>
            Cada rotina é diferente. Conheça os formatos e a composição dos
            produtos LipoVitta antes de escolher como começar.
          </p>

          <p className="font-sans font-normal text-base" style={{ color: "#555", lineHeight: 1.8 }}>
            As Cápsulas, o Shot Matinal e o Shot Rush têm ingredientes e
            orientações de uso próprios. Consulte as informações de cada produto
            e siga as recomendações do rótulo.
          </p>

          <p className="font-sans font-normal text-base" style={{ color: "#555", lineHeight: 1.8 }}>
            A LipoVitta reúne essas informações para ajudar você a fazer uma
            escolha consciente. Em caso de dúvidas sobre uso, converse com um
            profissional de saúde.
          </p>

          <ul className="flex flex-col gap-3">
            {checkItems.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <Check size={20} style={{ color: "#9BAE52" }} />
                <span className="font-sans font-normal text-base" style={{ color: "#333" }}>{item}</span>
              </li>
            ))}
          </ul>

          <button
            onClick={scrollToProducts}
            className="mt-2 w-full md:w-auto px-8 py-4 text-white font-bold rounded-full transition-colors text-sm tracking-wide cursor-pointer"
            style={{ background: "#9BAE52" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "#B8C77A")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "#9BAE52")
            }
          >
            VER A CÁPSULA PRINCIPAL
          </button>
        </div>
      </div>
    </section>
  );
};

export default RoutineSection;
