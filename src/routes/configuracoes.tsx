import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { languages } from "@/lib/data";

export const Route = createFileRoute("/configuracoes")({
  head: () => ({
    meta: [
      { title: "Configurações — Easy Training" },
      { name: "description", content: "Escolha o idioma do portal e defina se deseja receber notificações." },
      { property: "og:title", content: "Configurações — Easy Training" },
      { property: "og:description", content: "Idioma, notificações e preferências da sua conta." },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const [lang, setLang] = useState("pt-BR");
  const [notif, setNotif] = useState<"sim" | "nao">("sim");
  const [msg, setMsg] = useState("");

  return (
    <AppLayout title="Configurações" subtitle="Idioma e notificações">
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="surface p-5">
          <h2 className="font-semibold">Idiomas</h2>
          <p className="text-sm text-muted-foreground">Selecione o idioma de exibição do portal.</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 text-sm transition-colors ${
                  lang === l.code
                    ? "border-primary bg-primary/15 text-foreground"
                    : "border-border bg-secondary/30 text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className="text-lg" aria-hidden>
                  {l.flag}
                </span>
                {l.label}
              </button>
            ))}
          </div>
        </section>

        <section className="surface p-5">
          <h2 className="font-semibold">Notificações</h2>
          <p className="text-sm text-muted-foreground">
            Deseja receber avisos de aulas, provas e entregas por e-mail?
          </p>
          <div className="mt-4 flex gap-3">
            {(["sim", "nao"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setNotif(v)}
                className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
                  notif === v
                    ? "border-primary brand-gradient text-primary-foreground"
                    : "border-border bg-secondary/30 text-muted-foreground hover:text-foreground"
                }`}
              >
                {v === "sim" ? "Sim" : "Não"}
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              const l = languages.find((x) => x.code === lang)?.label;
              setMsg(`Preferências salvas: ${l} · Notificações: ${notif === "sim" ? "Sim" : "Não"}.`);
              setTimeout(() => setMsg(""), 3000);
            }}
            className="mt-5 w-full rounded-lg brand-gradient px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Confirmar
          </button>
          {msg && <p className="mt-3 text-sm text-success">{msg}</p>}
        </section>
      </div>
    </AppLayout>
  );
}
