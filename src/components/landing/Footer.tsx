import costLogo from "@/assets/cost-logo.png.asset.json";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-14">
      <div className="container mx-auto max-w-6xl px-5">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <a href="/" className="flex items-center">
              <img
                src={costLogo.url}
                alt="Cost Odontologia"
                className="h-10 w-auto md:h-12"
              />
            </a>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Atendimento odontológico premium, ágil e humanizado. Cuidamos do
              seu sorriso com excelência.
            </p>
          </div>

          <div className="text-sm text-muted-foreground">
            <p className="text-xs uppercase tracking-[0.2em] text-foreground">Contato</p>
            <p className="mt-3">Rod. Tertuliano Brito Xavier, 487 — sala 01</p>
            <p>Canasvieiras, Florianópolis · SC · 88054-600</p>
            <p className="mt-2">WhatsApp: (48) 999-979-926</p>
            <p className="mt-2 whitespace-pre-line">Dr. Leandro Ary R. S. Thiago{"\n"}CRO/SC 10.476 EPAO 1143</p>
          </div>

          <div className="text-sm text-muted-foreground">
            <p className="text-xs uppercase tracking-[0.2em] text-foreground">Redes Sociais</p>
            <div className="mt-3 flex items-center gap-3">
              <a
                href="https://www.instagram.com/costodontologia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-foreground transition hover:bg-primary hover:text-primary-foreground"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/COST.Odontologia/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-foreground transition hover:bg-primary hover:text-primary-foreground"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Cost Odontologia. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
