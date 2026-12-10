import { Star, ArrowUpRight } from "lucide-react";
import heroImage from "@/assets/hero-recepcao-cost-v2.png.asset.json";
import heroImageMobile from "@/assets/hero-recepcao-mobile.png.asset.json";
import costLogo from "@/assets/cost-logo.png.asset.json";
import { useBookingDialog } from "@/components/BookingDialog";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function Hero() {
  const { open } = useBookingDialog();
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Full-bleed background image */}
      <picture className="absolute inset-0 h-full w-full">
        <source media="(max-width: 767px)" srcSet={heroImageMobile.url} />
        <img
          src={heroImage.url}
          alt="Recepção da Cost Odontologia"
          fetchPriority="high"
          className="h-full w-full object-cover object-center md:object-[60%_center]"
        />
      </picture>

      {/* Overlays — escurecido à esquerda para legibilidade do texto, limpo à direita para o balcão */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/55 via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[oklch(0.20_0.03_70/0.35)] via-transparent to-transparent" />
      {/* Overlay extra no mobile para legibilidade do bloco inferior */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/30 to-transparent md:hidden" />

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-start px-5 pt-5 md:pl-20 md:pt-8">
        <img
          src={costLogo.url}
          alt="Cost Odontologia"
          className="hidden h-12 w-auto brightness-0 invert md:block"
        />
      </div>

      {/* Conteúdo — desktop: esquerda centralizado; mobile: parte inferior */}
      <div className="relative z-10 flex min-h-[calc(100vh-88px)] items-end justify-center px-5 pb-10 md:items-center md:justify-start md:px-10 md:pb-0 md:pl-20">
        <div className="w-full max-w-[480px] text-white md:text-left">
          <h1 className="text-[1.5rem] font-semibold leading-[1.1] tracking-tight md:text-[3rem]">
            Soluções odontológicas em Florianópolis para{" "}
            <span className="text-gradient-gold italic">transformar sorrisos</span>
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-white/85 md:mt-5 md:text-lg">
            Clínica especializada no coração de Canasvieiras atendimento ágil
            para você sair sorrindo.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3 md:justify-start">
            <button
              type="button"
              onClick={open}
              className="group inline-flex items-center gap-2 rounded-full bg-primary py-2 pl-6 pr-2 text-sm font-medium text-primary-foreground shadow-[var(--shadow-gold)]"
            >
              Agendar Consulta
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-[var(--bone)] transition group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
            <WhatsAppButton className="w-full sm:w-auto" />
          </div>

          <div className="mt-6 flex items-center gap-2 md:justify-start">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-xs text-white/80">
              Nota 5.0 no Google Reviews
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
