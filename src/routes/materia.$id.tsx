import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import professorPhoto from "@/assets/professor.jpg";
import { subjects } from "@/lib/data";

export const Route = createFileRoute("/materia/$id")({
  loader: ({ params }) => {
    const subject = subjects.find((s) => s.id === params.id);
    if (!subject) throw notFound();
    return { subject };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Matéria não encontrada — Easy Training" }, { name: "robots", content: "noindex" }] };
    }
    const { subject } = loaderData;
    return {
      meta: [
        { title: `${subject.name} — Easy Training` },
        {
          name: "description",
          content: `Materiais, avisos e atividades de ${subject.name} com ${subject.professor}.`,
        },
        { property: "og:title", content: `${subject.name} — Easy Training` },
        { property: "og:description", content: `Acompanhe slides, mural de avisos e entregas de ${subject.name}.` },
      ],
    };
  },
  component: SubjectPage,
});

function SubjectPage() {
  const { subject } = Route.useLoaderData();
  const [tab, setTab] = useState<"materia" | "atividades">("materia");
  const [uploads, setUploads] = useState<Record<string, string>>({});

  return (
    <AppLayout title={subject.name} subtitle={`${subject.professor} · ${subject.horario} · ${subject.sala}`}>
      <div className="inline-flex rounded-xl border border-border bg-secondary/40 p-1">
        {(["materia", "atividades"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-lg px-5 py-2 text-sm font-medium transition-colors ${
              tab === t ? "brand-gradient text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t === "materia" ? "Matéria" : "Atividades"}
          </button>
        ))}
      </div>

      {tab === "materia" ? (
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          <div className="surface p-5 text-center">
            <img
              src={professorPhoto}
              alt={subject.professor}
              width={512}
              height={512}
              loading="lazy"
              className="mx-auto h-28 w-28 rounded-full object-cover ring-2 ring-primary/60"
            />
            <p className="mt-3 font-semibold">{subject.professor}</p>
            <p className="text-sm text-muted-foreground">Professor responsável</p>
            <p className="mt-3 text-xs text-muted-foreground">{subject.horario}</p>
          </div>

          <div className="surface p-5 lg:col-span-2">
            <h2 className="font-semibold">Arquivos e slides</h2>
            <ul className="mt-3 space-y-2">
              {subject.arquivos.map((a) => (
                <li
                  key={a.nome}
                  className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-secondary/40 p-3"
                >
                  <span className="rounded-md brand-gradient px-2 py-1 text-[11px] font-semibold text-primary-foreground">
                    {a.tipo}
                  </span>
                  <span className="text-sm">{a.nome}</span>
                  <span className="text-xs text-muted-foreground">{a.tamanho}</span>
                  <button className="ml-auto rounded-lg border border-primary/60 px-3 py-1.5 text-xs text-primary-glow hover:bg-primary/10">
                    Baixar
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface p-5 lg:col-span-3">
            <h2 className="font-semibold">Mural de anúncios</h2>
            <ul className="mt-3 space-y-3">
              {subject.avisos.map((a) => (
                <li key={a.texto} className="rounded-lg border-l-4 border-primary bg-secondary/40 p-3">
                  <p className="text-xs text-muted-foreground">{a.data}</p>
                  <p className="text-sm">{a.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          {subject.atividades.map((at) => (
            <div key={at.nome} className="surface p-5">
              <div className="flex flex-wrap items-center gap-3">
                <div>
                  <h3 className="font-semibold">{at.nome}</h3>
                  <p className="text-sm text-muted-foreground">Entrega até {at.entrega}</p>
                </div>
                <span
                  className={`ml-auto rounded-full px-3 py-1 text-xs font-medium ${
                    at.status === "Entregue"
                      ? "bg-success/20 text-success"
                      : at.status === "Atrasada"
                        ? "bg-destructive/20 text-destructive"
                        : "bg-warning/20 text-warning"
                  }`}
                >
                  {at.status}
                </span>
              </div>

              <label className="mt-4 flex cursor-pointer flex-wrap items-center gap-3 rounded-lg border border-dashed border-border bg-secondary/30 p-4 text-sm text-muted-foreground hover:border-primary">
                <span aria-hidden>📎</span>
                <span>{uploads[at.nome] ?? "Enviar arquivo (PDF, imagens ou documentos)"}</span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) setUploads((u) => ({ ...u, [at.nome]: `Selecionado: ${f.name}` }));
                  }}
                />
              </label>
            </div>
          ))}
        </div>
      )}

      <Link to="/dashboard" className="mt-6 inline-block text-sm text-primary-glow">
        ← Voltar ao início
      </Link>
    </AppLayout>
  );
}
