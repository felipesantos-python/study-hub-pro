import { Link, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import logoAsset from "@/assets/logo.png.asset.json";
const logo = logoAsset.url;
import studentPhoto from "@/assets/student.jpg";
import { student, support } from "@/lib/data";

const nav = [
  { to: "/dashboard", label: "Início", icon: "▦" },
  { to: "/calendario", label: "Calendário", icon: "🗓" },
  { to: "/notas", label: "Notas e Faltas", icon: "📊" },
  { to: "/perfil", label: "Perfil", icon: "👤" },
  { to: "/configuracoes", label: "Configurações", icon: "⚙" },
] as const;

export function AppLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen lg:flex">
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-border bg-card/80 p-5 backdrop-blur-xl transition-transform lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Link to="/dashboard" className="flex items-center gap-3">
          <img src={logo} alt="Easy Training" width={40} height={40} className="h-10 w-10" />
          <span className="font-display text-lg font-semibold brand-text">Easy Training</span>
        </Link>

        <div className="mt-6 flex items-center gap-3 rounded-xl border border-border bg-secondary/40 p-3">
          <img
            src={studentPhoto}
            alt={student.name}
            width={512}
            height={512}
            loading="lazy"
            className="h-12 w-12 rounded-full object-cover ring-2 ring-primary/60"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{student.name}</p>
            <p className="text-xs text-muted-foreground">RA {student.ra}</p>
          </div>
        </div>

        <nav className="mt-6 space-y-1">
          {nav.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                  active
                    ? "brand-gradient text-primary-foreground glow"
                    : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                }`}
              >
                <span aria-hidden>{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          to="/"
          className="mt-6 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
        >
          <span aria-hidden>⏻</span> Sair
        </Link>
      </aside>

      {open && (
        <button
          aria-label="Fechar menu"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 bg-background/70 lg:hidden"
        />
      )}

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-border px-5 py-4 lg:px-10">
          <button
            onClick={() => setOpen(true)}
            aria-label="Abrir menu"
            className="rounded-lg border border-border px-3 py-2 text-sm lg:hidden"
          >
            ☰
          </button>
          <div>
            <h1 className="text-xl font-semibold sm:text-2xl">{title}</h1>
            {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
          </div>
          <img
            src={studentPhoto}
            alt={student.name}
            width={512}
            height={512}
            loading="lazy"
            className="ml-auto h-10 w-10 rounded-full object-cover ring-2 ring-primary/60"
          />
        </header>

        <main className="flex-1 px-5 py-6 lg:px-10">{children}</main>

        <footer className="border-t border-border bg-card/60 px-5 py-5 text-xs text-muted-foreground lg:px-10">
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <span>
              Suporte:{" "}
              <a className="text-primary-glow" href={`mailto:${support.email}`}>
                {support.email}
              </a>
            </span>
            <span>
              Contato:{" "}
              <a className="text-primary-glow" href={`tel:${support.phone}`}>
                {support.phone}
              </a>
            </span>
            <span>Desenvolvido por: {support.credits}</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
