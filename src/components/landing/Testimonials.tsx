import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import atendimentoAsset from "@/assets/atendimento-clinica.jpg.asset.json";

const testimonials = [
  {
    name: "Mariza Sanches",
    initials: "MS",
    text: "Fiquei surpresa ao conhecer a Clínica, recepção excelente ! Profissionais muito atenciosos e competentes ! Parabéns !",
    treatment: "Paciente",
  },
  {
    name: "William David",
    initials: "WD",
    text: "Fiz uma extração do dente recentemente e ocorreu tudo bem, Dra Rosvania nota 10, excelente profissional, muito atenciosa e simpática, ótimo atendimento.",
    treatment: "Extração",
  },
  {
    name: "Igor Samuel",
    initials: "IS",
    text: "Ótimo atendimento e ótimos profissionais!!! Doutora fez um excelente trabalho e ainda me explicou com clareza e simplicidade tudo para q eu possa entender.",
    treatment: "Paciente",
  },
  {
    name: "Kelly Cristina",
    initials: "KC",
    text: "Atendimento de primeira! Realizei uma cirurgia do ciso, estava muito ansiosa mas a dra Rosvania fez um excelente trabalho, super atenciosa. A recuperação foi muito tranquila por conta da qualidade do trabalho. Super recomendo",
    treatment: "Cirurgia do ciso",
  },
  {
    name: "Sabrina Machado",
    initials: "SM",
    text: "Fomos muito bem atendidos na clínica, a Dra Ive foi muito gentil e atenciosa com o meu filho de 10 anos, ele se sentiu muito seguro durante o procedimento e o pós foi muito tranquilo também. Gratidão",
    treatment: "Odontopediatria",
  },
  {
    name: "Anderson Nandy",
    initials: "AN",
    text: "Fiz um tratamento de clareamento com a dra Tainá, amei o resultado. Super recomendo. Lugar lindo e profissionais super atenciosos. Recepcionistas simpáticas e atenciosas. Sempre que preciso vou lá me consultar. Grato por tudo.",
    treatment: "Clareamento",
  },
];

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=cost+odontologia+florianopolis+reviews#lrd=0x952743ee310fb795:0xa4e9a13b60754873,1,,,,";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;

  const next = () => setIndex((p) => (p + 1) % total);
  const prev = () => setIndex((p) => (p - 1 + total) % total);

  // Touch drag for mobile
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => setTouchStart(e.touches[0].clientX);
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) (diff > 0 ? next : prev)();
    setTouchStart(null);
  };

  const t = testimonials[index];

  return (
    <section className="bg-secondary py-20 md:py-24">
      <div className="container mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          {/* LEFT COLUMN */}
          <div className="order-2 lg:order-2">
            <h2 className="text-3xl font-semibold text-foreground md:text-5xl">
              O que nossos{" "}
              <span className="text-gradient-gold italic">pacientes dizem</span>
            </h2>
            <p className="mt-4 max-w-lg text-base text-muted-foreground">
              Avaliações reais de pacientes que confiaram na Cost Odontologia para
              cuidar da saúde do sorriso.
            </p>

            {/* Google badge */}
            <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-card px-5 py-2.5 shadow-[var(--shadow-soft)] hairline-gold">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm font-medium text-foreground">
                Nota 5.0 no Google
                <span className="ml-2 text-muted-foreground">
                  · +100 avaliações
                </span>
              </p>
            </div>

            {/* Card slider */}
            <div
              className="mt-8"
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              <div
                key={t.name}
                className="relative animate-fade-in rounded-2xl bg-card p-7 text-card-foreground shadow-[var(--shadow-soft)] hairline-gold md:p-8"
              >
                <Quote className="absolute right-6 top-6 h-9 w-9 text-primary/25" />
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="mt-4 text-base leading-relaxed text-foreground md:text-lg">
                  "{t.text}"
                </p>
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-primary">
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {t.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {t.treatment}
                      </p>
                    </div>
                  </div>
                  <a
                    href={GOOGLE_REVIEWS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden text-xs font-medium text-primary underline-offset-4 hover:underline sm:inline"
                  >
                    Ver no Google
                  </a>
                </div>
              </div>

              {/* Controls */}
              <div className="mt-5 flex items-center justify-between">
                <div className="flex gap-1.5">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Depoimento ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        i === index
                          ? "w-7 bg-primary"
                          : "w-1.5 bg-foreground/20"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Depoimento anterior"
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-card text-primary ring-1 ring-primary/40 transition hover:bg-primary hover:text-primary-foreground"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Próximo depoimento"
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition hover:scale-105"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN — image */}
          <div className="order-1 lg:order-1">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary/30 to-transparent blur-2xl" />
              <div className="absolute -left-3 -top-3 hidden h-24 w-24 rounded-tl-[2rem] border-l-2 border-t-2 border-primary md:block" />
              <div className="absolute -bottom-3 -right-3 hidden h-24 w-24 rounded-br-[2rem] border-b-2 border-r-2 border-primary md:block" />
              <img
                src={atendimentoAsset.url}
                alt="Atendimento odontológico na Cost Odontologia"
                loading="lazy"
                className="relative h-[420px] w-full rounded-[1.75rem] object-cover object-[50%_25%] shadow-[var(--shadow-soft)] md:h-[520px] lg:h-[560px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
