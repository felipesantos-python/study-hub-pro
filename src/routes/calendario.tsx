import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { octoberEvents, type CalEvent } from "@/lib/data";

export const Route = createFileRoute("/calendario")({
  head: () => ({
    meta: [
      { title: "Calendário estudantil — Easy Training" },
      {
        name: "description",
        content: "Visão mensal das aulas, provas, entregas e eventos importantes do semestre.",
      },
      { property: "og:title", content: "Calendário estudantil — Easy Training" },
      { property: "og:description", content: "Acompanhe aulas, provas e eventos em uma visão mensal interativa." },
    ],
  }),
  component: CalendarPage,
});

const weekdays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const daysInMonth = 31;
const firstWeekday = 3; // 01/10 cai numa quarta

const typeStyle: Record<CalEvent["type"], string> = {
  materia: "bg-primary",
  importante: "bg-destructive",
  prova: "bg-warning",
};

function CalendarPage() {
  const [selected, setSelected] = useState(18);
  const dayEvents = octoberEvents.filter((e) => e.day === selected);

  return (
    <AppLayout title="Calendário estudantil" subtitle="Outubro de 2026">
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="surface p-5 lg:col-span-2">
          <div className="grid grid-cols-7 gap-1.5 text-center text-xs text-muted-foreground">
            {weekdays.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-7 gap-1.5">
            {Array.from({ length: firstWeekday }).map((_, i) => (
              <span key={`e${i}`} />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
              const evs = octoberEvents.filter((e) => e.day === day);
              const active = selected === day;
              return (
                <button
                  key={day}
                  onClick={() => setSelected(day)}
                  className={`aspect-square rounded-lg border border-border p-1.5 text-sm transition-colors ${
                    active ? "brand-gradient text-primary-foreground glow" : "bg-secondary/30 hover:bg-secondary/70"
                  }`}
                >
                  <span>{day}</span>
                  <span className="mt-1 flex justify-center gap-1">
                    {evs.map((e, i) => (
                      <span key={i} className={`h-1.5 w-1.5 rounded-full ${typeStyle[e.type]}`} />
                    ))}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap gap-4 text-xs text-muted-foreground">
            <Legend color="bg-primary" label="Dia selecionado e matérias" />
            <Legend color="bg-destructive" label="Eventos importantes" />
            <Legend color="bg-warning" label="Provas e atividades" />
          </div>
        </div>

        <div className="surface p-5">
          <h2 className="font-semibold">{String(selected).padStart(2, "0")}/10/2026</h2>
          {dayEvents.length === 0 ? (
            <p className="mt-3 text-sm text-muted-foreground">Nenhum evento marcado para este dia.</p>
          ) : (
            <ul className="mt-3 space-y-3">
              {dayEvents.map((e) => (
                <li key={e.label} className="rounded-lg border border-border bg-secondary/40 p-3">
                  <span className={`mb-2 inline-block h-2 w-2 rounded-full ${typeStyle[e.type]}`} />
                  <p className="text-sm">{e.label}</p>
                </li>
              ))}
            </ul>
          )}

          <h3 className="mt-6 text-sm font-semibold text-muted-foreground">Próximos do mês</h3>
          <ul className="mt-2 space-y-2 text-sm">
            {octoberEvents.slice(0, 5).map((e) => (
              <li key={e.label} className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${typeStyle[e.type]}`} />
                <span className="text-muted-foreground">{String(e.day).padStart(2, "0")}/10</span>
                <span className="truncate">{e.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AppLayout>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className={`h-3 w-3 rounded-full ${color}`} /> {label}
    </span>
  );
}
