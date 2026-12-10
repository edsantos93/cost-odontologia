import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "A consulta é paga ou gratuita?",
    a: "A primeira consulta de avaliação tem valor promocional. Entre em contato pelo WhatsApp para receber as condições atualizadas.",
  },
  {
    q: "Vocês aceitam plano odontológico?",
    a: "Não aceitamos planos odontológicos, somente particular!",
  },
  {
    q: "Como funciona o agendamento?",
    a: "Você entra em contato pelo WhatsApp, informa sua necessidade e nossa equipe verifica os melhores horários disponíveis para você.",
  },
  {
    q: "Quanto tempo dura uma consulta?",
    a: "Em média, uma consulta inicial de avaliação dura de 30 a 50 minutos, dependendo do tratamento necessário.",
  },
  {
    q: "Atendem crianças?",
    a: "Sim, atendemos pacientes de todas as idades, com cuidado especial para o conforto dos pequenos.",
  },
  {
    q: "Preciso levar algum documento?",
    a: "Recomendamos levar um documento com foto.",
  },
];

export function Faq() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container mx-auto max-w-3xl px-5">
        <div className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-primary">
            Tire suas dúvidas
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-foreground md:text-5xl">
            Dúvidas <span className="italic text-gradient-gold">frequentes</span>
          </h2>
        </div>

        <Accordion type="single" collapsible className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="rounded-2xl border border-border bg-primary px-6 shadow-[var(--shadow-soft)]"
            >
              <AccordionTrigger className="py-5 text-left text-base font-semibold text-foreground hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
