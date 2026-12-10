import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useBookingDialog } from "@/components/BookingDialog";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import antesAsset from "@/assets/antes-sorriso.png.asset.json";
import depoisAsset from "@/assets/depois-sorriso.png.asset.json";

export function BeforeAfter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const [pos, setPos] = useState(50);
  const { open } = useBookingDialog();

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!draggingRef.current) return;
      updateFromClientX(e.clientX);
    };
    const onUp = () => {
      draggingRef.current = false;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [updateFromClientX]);

  const startDrag = (e: React.PointerEvent) => {
    draggingRef.current = true;
    updateFromClientX(e.clientX);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 4));
    if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 4));
  };

  return (
    <section className="bg-background py-20 md:py-24">
      <div className="container mx-auto max-w-5xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold text-foreground md:text-5xl">
            Veja o resultado de quem{" "}
            <span className="text-gradient-gold italic">
              confia no nosso cuidado
            </span>
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Arraste para ver a transformação.
          </p>
        </div>

        <div className="relative mx-auto mt-10 max-w-3xl">
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary/30 to-transparent blur-2xl" />
          <div
            ref={containerRef}
            className="relative aspect-[2/1] overflow-hidden rounded-[1.75rem] bg-card shadow-[var(--shadow-soft)] hairline-gold select-none touch-none"
            onPointerDown={startDrag}
          >
            {/* Depois (base) */}
            <img
              src={depoisAsset.url}
              alt="Sorriso depois do tratamento na Cost Odontologia"
              className="absolute inset-0 h-full w-full object-cover"
              draggable={false}
            />
            {/* Antes (clipped) */}
            <div
              className="absolute inset-0 h-full overflow-hidden"
              style={{ width: `${pos}%` }}
            >
              <img
                src={antesAsset.url}
                alt="Sorriso antes do tratamento"
                className="absolute inset-0 h-full w-full object-cover"
                style={{ width: `${(100 / pos) * 100}%`, maxWidth: "none" }}
                draggable={false}
              />
            </div>

            {/* Labels */}
            <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-bone backdrop-blur">
              Antes
            </span>
            <span className="absolute right-4 top-4 rounded-full bg-primary/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground backdrop-blur">
              Depois
            </span>

            {/* Divider line + handle */}
            <div
              className="pointer-events-none absolute inset-y-0"
              style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
            >
              <div className="relative h-full w-[2px] bg-primary shadow-[var(--shadow-gold)]">
                <button
                  type="button"
                  role="slider"
                  aria-label="Arraste para comparar antes e depois"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(pos)}
                  tabIndex={0}
                  onKeyDown={onKey}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    draggingRef.current = true;
                  }}
                  className="pointer-events-auto absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[var(--shadow-gold)] hairline-gold transition hover:scale-105 md:h-14 md:w-14"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-muted-foreground">
          Resultado real de um atendimento realizado, mostrando a evolução
          estética de forma clara e objetiva.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={open}
            className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-gold)] transition hover:bg-primary/90 md:text-base"
          >
            Quero uma avaliação
          </button>
          <WhatsAppButton />
        </div>
      </div>
    </section>
  );
}
