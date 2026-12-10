import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { BookingDialogProvider } from "@/components/BookingDialog";
import { FloatingWhatsAppButton } from "@/components/WhatsAppButton";
import { Hero } from "@/components/landing/Hero";
import { Problems } from "@/components/landing/Problems";
import { VideoTestimonial } from "@/components/landing/VideoTestimonial";
import { Services } from "@/components/landing/Services";
import { BeforeAfter } from "@/components/landing/BeforeAfter";
import { Testimonials } from "@/components/landing/Testimonials";
import { Faq } from "@/components/landing/Faq";
import { FinalCta } from "@/components/landing/FinalCta";
import { Footer } from "@/components/landing/Footer";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cost Odontologia · Estética — Consulta Odontológica Premium" },
      {
        name: "description",
        content:
          "Clínica odontológica premium com atendimento ágil e humanizado. Agende sua consulta hoje mesmo pelo WhatsApp.",
      },
      { property: "og:title", content: "Cost Odontologia · Estética" },
      {
        property: "og:description",
        content:
          "Atendimento odontológico ágil e premium. Agende sua consulta hoje pelo WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://implante.clinicacost.com.br/" },
      { property: "og:image", content: "https://implante.clinicacost.com.br/assets/social-cost.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://implante.clinicacost.com.br/assets/social-cost.webp" },
    ],
    links: [
      { rel: "canonical", href: "https://implante.clinicacost.com.br/" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <BookingDialogProvider>
      <main className="min-h-screen bg-background">
        <Hero />
        <Problems />
        <VideoTestimonial />
        <Services />
        <BeforeAfter />
        <Testimonials />
        <Faq />
        <FinalCta />
        <Footer />

        <FloatingWhatsAppButton />
        <Toaster position="top-center" />
      </main>
    </BookingDialogProvider>
  );
}
