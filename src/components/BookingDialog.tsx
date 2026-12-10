import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const WEBHOOK_URL =
  "https://services.leadconnectorhq.com/hooks/epn5rKSjaJ4bGyQtwEEx/webhook-trigger/4ef9f543-e563-440a-bb6a-b3ef8244cbe4";

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Informe seu nome completo" })
    .max(100),
  email: z
    .string()
    .trim()
    .email({ message: "E-mail inválido" })
    .max(255),
  phone: z
    .string()
    .trim()
    .min(8, { message: "Telefone inválido" })
    .max(20),
});

type BookingCtx = { open: () => void; close: () => void };
const Ctx = createContext<BookingCtx | null>(null);

export function useBookingDialog() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useBookingDialog must be used within BookingDialogProvider");
  return ctx;
}

export function BookingDialogProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      name: form.get("name"),
      email: form.get("email"),
      phone: form.get("phone"),
    });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Dados inválidos");
      return;
    }
    setSubmitting(true);
    try {
      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          source: "site-cost-odontologia",
          submitted_at: new Date().toISOString(),
        }),
      });
      if (!response.ok) throw new Error(`Webhook respondeu ${response.status}`);
      setIsOpen(false);
      navigate({ to: "/obrigado" });
    } catch {
      toast.error("Não foi possível enviar. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Ctx.Provider value={{ open, close }}>
      {children}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Agendar consulta</DialogTitle>
            <DialogDescription>
              Preencha seus dados e nossa equipe entrará em contato para
              confirmar seu horário.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="booking-name">Nome</Label>
              <Input
                id="booking-name"
                name="name"
                autoComplete="name"
                placeholder="Seu nome completo"
                required
                maxLength={100}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="booking-email">E-mail</Label>
              <Input
                id="booking-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="voce@email.com"
                required
                maxLength={255}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="booking-phone">Telefone</Label>
              <Input
                id="booking-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="(48) 99999-9999"
                required
                maxLength={20}
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-gold)] transition hover:bg-primary/90 disabled:opacity-60"
            >
              {submitting ? "Enviando..." : "Quero agendar"}
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </Ctx.Provider>
  );
}
