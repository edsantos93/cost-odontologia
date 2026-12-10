import { Clock, MapPin, Phone, Bus } from "lucide-react";
import { useBookingDialog } from "@/components/BookingDialog";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function FinalCta() {
  const { open } = useBookingDialog();
  return (
    <section id="agendar" className="relative overflow-hidden bg-secondary py-20 md:py-24">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-[var(--gold)] opacity-10 blur-3xl" />

      <div className="container relative mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2 lg:items-start">
        {/* LEFT: Headline + clinic info */}
        <div className="space-y-6 text-foreground">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-primary">
            Agendar consulta
          </p>
          <h2 className="text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl">
            Cuide do seu sorriso hoje.{" "}
            <span className="text-gradient-gold italic">Não deixe para depois.</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Agende sua consulta na Cost Odontologia e receba atendimento em até 2 dias úteis.
          </p>

          <div className="flex items-center gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-soft)] hairline-gold">
            <Clock className="h-5 w-5 shrink-0 text-primary" />
            <p className="text-sm text-foreground">
              Seg a Sex · 9h às 12h · 13h30 às 18h
            </p>
          </div>

          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-card text-primary hairline-gold">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Endereço</p>
                <p className="text-sm text-foreground">
                  Rod. Tertuliano Brito Xavier, 487 — sala 01 · Canasvieiras, Florianópolis · SC · 88054-600
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-card text-primary hairline-gold">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">WhatsApp</p>
                <p className="text-sm text-foreground">(48) 999-979-926</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-card text-primary hairline-gold">
                <Bus className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Acesso</p>
                <p className="text-sm text-foreground">Fácil acesso por transporte público</p>
              </div>
            </li>
          </ul>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="https://maps.google.com/?q=Rod.+Tertuliano+Brito+Xavier,+487+-+Canasvieiras,+Florianopolis"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center rounded-full border border-primary/60 bg-transparent px-6 py-3 text-sm font-semibold text-foreground transition hover:border-primary hover:bg-primary/10"
            >
              Traçar rota
            </a>
            <button
              type="button"
              onClick={open}
              className="inline-flex flex-1 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-gold)] transition hover:bg-primary/90"
            >
              Agendar agora
            </button>
            <WhatsAppButton className="flex-1" />
          </div>
        </div>

        {/* RIGHT: Map */}
        <div className="h-full">
          <div className="overflow-hidden rounded-3xl shadow-[var(--shadow-soft)] hairline-gold h-full min-h-[420px] md:min-h-[520px]">
            <iframe
              title="Mapa Cost Odontologia"
              src="https://www.google.com/maps?q=Rod.+Tertuliano+Brito+Xavier,+487+-+Canasvieiras,+Florian%C3%B3polis+-+SC,+88054-600&output=embed"
              loading="lazy"
              className="h-full w-full border-0 min-h-[420px] md:min-h-[520px]"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
