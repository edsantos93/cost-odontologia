import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { useBookingDialog } from "@/components/BookingDialog";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import videoAsset from "@/assets/depoimento-cost.mp4.asset.json";

export function VideoTestimonial() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const { open } = useBookingDialog();

  const handlePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = false;
    v.play();
    setPlaying(true);
  };

  return (
    <section className="bg-background py-20 md:py-24">
      <div className="container mx-auto max-w-5xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold text-foreground md:text-5xl">
            Veja a experiência real de quem já{" "}
            <span className="text-gradient-gold italic">
              utilizou nossos serviços
            </span>
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            História real de quem já teve seu sorriso transformado na Cost Odontologia
          </p>
        </div>

        <div className="relative mx-auto mt-10 max-w-3xl">
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary/30 to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.75rem] bg-card shadow-[var(--shadow-soft)] hairline-gold">
            <video
              ref={videoRef}
              src={videoAsset.url}
              className="h-auto w-full"
              playsInline
              preload="metadata"
              controls={playing}
              onPause={() => setPlaying(false)}
              onPlay={() => setPlaying(true)}
            />
            {!playing && (
              <button
                type="button"
                onClick={handlePlay}
                aria-label="Reproduzir depoimento"
                className="absolute inset-0 flex items-center justify-center bg-ink/30 transition hover:bg-ink/20"
              >
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[var(--shadow-gold)] transition hover:scale-105 md:h-24 md:w-24">
                  <Play className="h-8 w-8 fill-current md:h-10 md:w-10" />
                </span>
              </button>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={open}
            className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-gold)] transition hover:bg-primary/90 md:text-base"
          >
            Quero saber mais
          </button>
          <WhatsAppButton />
        </div>
      </div>
    </section>
  );
}
