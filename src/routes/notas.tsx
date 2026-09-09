import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { grades } from "@/lib/data";

export const Route = createFileRoute("/notas")({
  head: () => ({
    meta: [
      { title: "Notas e Faltas — Easy Training" },
      {
        name: "description",
        content: "Consulte frequência, nota atual e faltas em cada matéria matriculada no semestre.",
      },
      { property: "og:title", content: "Notas e Faltas — Easy Training" },
      { property: "og:description", content: "Frequência, notas e faltas por matéria em uma tabela clara." },
    ],
  }),
  component: GradesPage,
});

function GradesPage() {
  return (
    <AppLayout title="Notas e Faltas" subtitle="Semestre 2026/2">
      <div className="surface overflow-x-auto p-1">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="text-left text-muted-foreground">
              <th className="px-4 py-3 font-medium">Matéria</th>
              <th className="px-4 py-3 font-medium">Frequência</th>
              <th className="px-4 py-3 font-medium">Nota atual</th>
              <th className="px-4 py-3 font-medium">Faltas</th>
              <th className="px-4 py-3 font-medium">Situação</th>
            </tr>
          </thead>
          <tbody>
            {grades.map((g) => {
              const ok = g.frequencia >= 75 && g.nota >= 7;
              return (
                <tr key={g.materia} className="border-t border-border">
                  <td className="px-4 py-4 font-medium">{g.materia}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-secondary">
                        <div
                          className={`h-full ${g.frequencia >= 75 ? "brand-gradient" : "bg-destructive"}`}
                          style={{ width: `${g.frequencia}%` }}
                        />
                      </div>
                      {g.frequencia}%
                    </div>
                  </td>
                  <td className="px-4 py-4 font-semibold brand-text">{g.nota.toFixed(1)}</td>
                  <td className="px-4 py-4">{g.faltas}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        ok ? "bg-success/20 text-success" : "bg-warning/20 text-warning"
                      }`}
                    >
                      {ok ? "Aprovado parcial" : "Atenção"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-xs text-muted-foreground">
        Frequência mínima para aprovação: 75%. Nota mínima: 7,0.
      </p>
    </AppLayout>
  );
}
