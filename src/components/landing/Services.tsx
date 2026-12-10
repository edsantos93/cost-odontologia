import { useEffect, useRef, useState } from "react";
import {
  Stethoscope,
  Sparkles,
  Wrench,
  Scissors,
  Activity,
  Sun,
} from "lucide-react";
import { useBookingDialog } from "@/components/BookingDialog";


const services = [
  {
    icon: Stethoscope,
    title: "Consulta e Diagnóstico",
    desc: "Avaliação completa para entender sua necessidade e indicar o melhor tratamento.",
  },
  {
    icon: Sparkles,
    title: "Limpeza e Profilaxia",
    desc: "Prevenção, remoção de placa e cuidado com a saúde bucal.",
  },
  {
    icon: Wrench,
    title: "Restaurações",
    desc: "Tratamento para cáries, obturações danificadas ou dentes comprometidos.",
  },
  {
    icon: Scissors,
    title: "Extração Dentária",
    desc: "Procedimento realizado com segurança, cuidado e orientação profissional.",
  },
  {
    icon: Activity,
    title: "Tratamento de Canal",
    desc: "Tratamento para dores persistentes e infecções internas no dente.",
  },
  {
    icon: Sun,
    title: "Clareamento Dental",
    desc: "Mais estética e confiança para o seu sorriso, com acompanhamento profissional.",
  },
];

// Desktop positions around the central title — 2 top, 2 sides, 2 bottom
const desktopPositions = [
  "lg:absolute lg:top-[4%] lg:left-[6%] lg:w-[270px]",
  "lg:absolute lg:top-[4%] lg:right-[6%] lg:w-[270px]",
  "lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:left-0 lg:w-[250px]",
  "lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:right-0 lg:w-[250px]",
  "lg:absolute lg:bottom-[4%] lg:left-[10%] lg:w-[270px]",
  "lg:absolute lg:bottom-[4%] lg:right-[10%] lg:w-[270px]",
];

function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when section's top hits ~80% viewport, 1 when section's bottom passes ~30% viewport
      const start = vh * 0.85;
      const end = -rect.height + vh * 0.3;
      const total = start - end;
      const current = start - rect.top;
      const p = Math.max(0, Math.min(1, current / total));
      setProgress(p);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return { ref, progress };
}

function cardStyle(progress: number, index: number, total: number) {
  // Reveal cards sequentially across [0.1, 0.85] of section scroll
  const startWindow = 0.1;
  const endWindow = 0.85;
  const span = endWindow - startWindow;
  const slot = span / total;
  const overlap = 0.55; // each card takes a bit longer than its slot for smoothness
  const cardStart = startWindow + index * slot;
  const cardEnd = cardStart + slot * (1 + overlap);
  const raw = (progress - cardStart) / (cardEnd - cardStart);
  const t = Math.max(0, Math.min(1, raw));
  // easeOutCubic
  const eased = 1 - Math.pow(1 - t, 3);

  const opacity = eased;
  const scale = 0.92 + eased * 0.08;
  const blur = (1 - eased) * 8;
  const translateY = (1 - eased) * 16;

  return {
    opacity,
    filter: `blur(${blur}px)`,
    transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
    transition: "opacity 120ms linear, filter 120ms linear, transform 120ms linear",
    willChange: "opacity, filter, transform",
  } as React.CSSProperties;
}

export function Services() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const { open } = useBookingDialog();


  const titleVisible = progress > 0.02;
  const ctaProgress = Math.max(0, Math.min(1, (progress - 0.88) / 0.12));
  const ctaEased = 1 - Math.pow(1 - ctaProgress, 3);

  return (
    <section id="servicos" className="bg-background py-20 md:py-24">
      <div className="container mx-auto max-w-6xl px-5">
        <div
          ref={ref}
          className="relative lg:min-h-[680px]"
          style={{ minHeight: undefined }}
        >
          {/* Central title */}
          <div className="relative z-10 mx-auto max-w-xl text-center lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2">
            <p
              className="text-xs font-medium uppercase tracking-[0.22em] text-primary transition-all duration-700"
              style={{
                opacity: titleVisible ? 1 : 0,
                transform: titleVisible ? "translateY(0)" : "translateY(8px)",
              }}
            >
              Tratamentos
            </p>
            <h2
              className="mt-4 text-3xl font-semibold text-foreground md:text-5xl transition-all duration-700"
              style={{
                opacity: titleVisible ? 1 : 0,
                transform: titleVisible ? "translateY(0)" : "translateY(12px)",
              }}
            >
              O que tratamos na{" "}
              <span className="text-gradient-gold italic">Cost Odontologia</span>
            </h2>
            <div
              className="mx-auto mt-6 h-px w-24 bg-primary/40 transition-all duration-700"
              style={{
                opacity: titleVisible ? 1 : 0,
                transform: titleVisible ? "scaleX(1)" : "scaleX(0)",
              }}
            />
          </div>

          {/* Cards: stacked on mobile, around the title on desktop */}
          <div className="mt-12 grid grid-cols-1 gap-4 lg:mt-0 lg:block lg:gap-0">
            {services.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className={`${desktopPositions[i]} group rounded-2xl bg-primary p-5 shadow-[var(--shadow-soft)] hover:-translate-y-1 hover:shadow-[var(--shadow-gold)]`}
                style={cardStyle(progress, i, services.length)}
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-foreground text-primary ring-1 ring-primary/40">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0 text-left">
                    <h3 className="text-base font-semibold text-foreground">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="mt-14 text-center"
          style={{
            opacity: ctaEased,
            filter: `blur(${(1 - ctaEased) * 6}px)`,
            transform: `translateY(${(1 - ctaEased) * 10}px)`,
            transition: "opacity 200ms linear, filter 200ms linear, transform 200ms linear",
          }}
        >
          <button
            type="button"
            onClick={open}
            className="inline-flex items-center gap-2 text-base font-medium text-foreground underline decoration-primary decoration-2 underline-offset-8 transition hover:text-primary"
          >
            Não encontrou o que procura? Fale com a gente →
          </button>
        </div>
      </div>
    </section>
  );
}
