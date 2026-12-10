import {
  Activity,
  Droplet,
  AlertTriangle,
  CalendarX,
  Smile,
  Sparkles,
  Heart,
  Stethoscope,
  ArrowUpRight,
} from "lucide-react";
import equipe from "@/assets/equipe-cost.jpg.asset.json";
import acolhimento from "@/assets/atendimento-paciente.jpeg.asset.json";
import { useBookingDialog } from "@/components/BookingDialog";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const problems = [
  { icon: Activity, title: "Dor de dente ou sensibilidade" },
  { icon: Droplet, title: "Gengiva sangrando" },
  { icon: AlertTriangle, title: "Dente quebrado ou obturação caída" },
  { icon: CalendarX, title: "Faz tempo que não vai ao dentista" },
  { icon: Smile, title: "Quer avaliar a saúde do sorriso" },
];

export function Problems() {
  const { open } = useBookingDialog();
  return (
    <section className="bg-secondary py-16 md:py-20">
      <div className="container mx-auto max-w-6xl px-5">
        <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-14">
          {/* LEFT — copy + problems + CTA */}
          <div className="order-2 space-y-6 md:order-1">
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-primary">
              VOCÊ NÃO ESTÁ SOZINHO
            </p>
            <h2 className="text-3xl font-medium leading-[1.05] tracking-tight text-foreground md:text-5xl">
              Dor, incômodo ou faz tempo que você{" "}
              <span className="font-serif italic text-gradient-gold">
                não vai ao dentista
              </span>
              ?
            </h2>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground">
              Na Cost Odontologia, você encontra atendimento humanizado e mais
              de 16 anos de experiência para cuidar da sua saúde bucal com
              segurança.
            </p>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {problems.map(({ icon: Icon, title }) => (
                <div
                  key={title}
                  className="flex items-center gap-3 rounded-xl bg-card p-3 shadow-[var(--shadow-soft)]"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-foreground text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-medium text-foreground">{title}</p>
                </div>
              ))}
            </div>

            <p className="text-sm italic text-muted-foreground">
              Se você se identificou com algum desses sinais, agende uma
              avaliação.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={open}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground py-2 pl-6 pr-2 text-sm font-medium text-[var(--bone)] shadow-[var(--shadow-soft)]"
              >
                Agendar Avaliação
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
              <WhatsAppButton />
            </div>
          </div>

          {/* RIGHT — team photo + acolhimento, with floating gold accents */}
          <div className="relative order-1 space-y-5 md:order-2">
            <div className="relative">
              <div className="overflow-hidden rounded-[1.5rem] shadow-[var(--shadow-soft)] md:rounded-[2rem]">
                <img
                  src={equipe.url}
                  alt="Equipe da Cost Odontologia"
                  width={1280}
                  height={720}
                  loading="lazy"
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="absolute -top-4 right-8 flex h-12 w-12 items-center justify-center rounded-full bg-card shadow-[var(--shadow-soft)] hairline-gold">
                <Sparkles className="h-4 w-4 text-primary" />
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-[1.5rem] shadow-[var(--shadow-soft)] md:rounded-[2rem]">
                <img
                  src={acolhimento.url}
                  alt="Profissional da Cost Odontologia acolhendo paciente"
                  width={1140}
                  height={1520}
                  loading="lazy"
                  className="h-auto w-full max-h-[300px] object-cover md:max-h-[360px]"
                  style={{ objectPosition: "50% 20%" }}
                />
              </div>
              <div className="absolute -bottom-4 left-8 flex h-12 w-12 items-center justify-center rounded-full bg-card shadow-[var(--shadow-soft)] hairline-gold">
                <Heart className="h-4 w-4 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
