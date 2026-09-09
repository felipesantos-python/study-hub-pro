import { createFileRoute, Link } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { grades, student, subjects } from "@/lib/data";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard do aluno — Easy Training" },
      {
        name: "description",
        content: "Atalhos para calendário, notas e faltas, além das matérias matriculadas do semestre.",
      },
      { property: "og:title", content: "Dashboard do aluno — Easy Training" },
      { property: "og:description", content: "Veja suas matérias, atividades e desempenho no semestre." },
    ],
  }),
  component: Dashboard,
});

const shortcuts = [
  { to: "/calendario", label: "Calendário", desc: "Aulas, provas e eventos", icon: "🗓" },
  { to: "/notas", label: "Notas e Faltas", desc: "Frequência e desempenho", icon: "📊" },
  { to: "/perfil", label: "Perfil", desc: "Dados cadastrais", icon: "👤" },
] as const;

function Dashboard() {
  const media = (grades.reduce((a, g) => a + g.nota, 0) / grades.length).toFixed(1);
  const freq = Math.round(grades.reduce((a, g) => a + g.frequencia, 0) / grades.length);
  const pendentes = subjects.flatMap((s) => s.atividades).filter((a) => a.status !== "Entregue").length;

  return (
    <AppLayout title={`Olá, ${student.name.split(" ")[0]}!`} subtitle={`${student.curso} · ${student.semestre}`}>
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Média geral", value: media },
          { label: "Frequência média", value: `${freq}%` },
          { label: "Atividades pendentes", value: String(pendentes) },
        ].map((s) => (
          <div key={s.label} className="surface p-5">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="mt-1 text-3xl font-semibold brand-text">{s.value}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-8 text-lg font-semibold">Atalhos rápidos</h2>
      <div className="mt-3 grid gap-4 sm:grid-cols-3">
        {shortcuts.map((s) => (
          <Link key={s.to} to={s.to} className="surface p-5 transition-transform hover:-translate-y-1 hover:glow">
            <span className="text-2xl" aria-hidden>
              {s.icon}
            </span>
            <p className="mt-2 font-semibold">{s.label}</p>
            <p className="text-sm text-muted-foreground">{s.desc}</p>
          </Link>
        ))}
      </div>

      <h2 className="mt-8 text-lg font-semibold">Matérias matriculadas</h2>
      <div className="mt-3 grid gap-4 md:grid-cols-2">
        {subjects.map((s) => (
          <Link
            key={s.id}
            to="/materia/$id"
            params={{ id: s.id }}
            className="surface p-5 transition-transform hover:-translate-y-1 hover:glow"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold">{s.name}</h3>
                <p className="text-sm text-muted-foreground">{s.professor}</p>
              </div>
              <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                {s.sala}
              </span>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">{s.horario}</p>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-secondary">
              <div className="h-full brand-gradient" style={{ width: `${s.progresso}%` }} />
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">{s.progresso}% do conteúdo concluído</p>
          </Link>
        ))}
      </div>
    </AppLayout>
  );
}
