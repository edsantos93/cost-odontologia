import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import costLogo from "@/assets/cost-logo.png.asset.json";

export const Route = createFileRoute("/obrigado")({
  head: () => ({
    meta: [
      { title: "Obrigado · Cost Odontologia" },
      {
        name: "description",
        content:
          "Recebemos seu pedido de agendamento. Em instantes nossa equipe entrará em contato para confirmar seu horário.",
      },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Obrigado · Cost Odontologia" },
      {
        property: "og:description",
        content:
          "Recebemos seu pedido de agendamento. Em instantes nossa equipe entrará em contato para confirmar seu horário.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ObrigadoPage,
});

function ObrigadoPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-5 py-16 text-center">
      <img
        src={costLogo.url}
        alt="Cost Odontologia"
        className="mb-10 h-12 w-auto"
      />
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 text-primary">
        <CheckCircle2 className="h-9 w-9" />
      </div>
      <h1 className="mt-6 max-w-xl text-3xl font-semibold leading-tight md:text-4xl">
        Recebemos sua solicitação!
      </h1>
      <p className="mt-4 max-w-lg text-base text-muted-foreground md:text-lg">
        Nossa equipe entrará em contato em instantes pelo telefone informado para
        confirmar seu agendamento. Obrigado por escolher a Cost Odontologia.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center justify-center rounded-full border border-primary/60 px-6 py-3 text-sm font-semibold text-foreground transition hover:border-primary hover:bg-primary/10"
      >
        Voltar para o início
      </Link>
    </main>
  );
}
