import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import studentPhoto from "@/assets/student.jpg";
import { student } from "@/lib/data";

export const Route = createFileRoute("/perfil")({
  head: () => ({
    meta: [
      { title: "Perfil do aluno — Easy Training" },
      { name: "description", content: "Dados cadastrais do aluno: documentos, contato e endereço completo." },
      { property: "og:title", content: "Perfil do aluno — Easy Training" },
      { property: "og:description", content: "Mantenha seus dados cadastrais atualizados no portal." },
    ],
  }),
  component: ProfilePage,
});

const fields = [
  ["Nome completo", "name"],
  ["RA", "ra"],
  ["E-mail", "email"],
  ["CPF", "cpf"],
  ["RG", "rg"],
  ["Celular", "celular"],
  ["Etnia", "etnia"],
  ["Data de nascimento", "nascimento"],
  ["Curso", "curso"],
  ["Semestre", "semestre"],
  ["CEP", "cep"],
  ["Endereço", "endereco"],
  ["Número", "numero"],
  ["Complemento", "complemento"],
  ["Bairro", "bairro"],
  ["Cidade", "cidade"],
  ["Estado", "estado"],
] as const;

function ProfilePage() {
  const [form, setForm] = useState({ ...student });
  const [saved, setSaved] = useState(false);

  return (
    <AppLayout title="Perfil do aluno" subtitle="Dados cadastrais">
      <div className="surface flex flex-wrap items-center gap-4 p-5">
        <img
          src={studentPhoto}
          alt={form.name}
          width={512}
          height={512}
          loading="lazy"
          className="h-20 w-20 rounded-full object-cover ring-2 ring-primary/60"
        />
        <div>
          <p className="text-lg font-semibold">{form.name}</p>
          <p className="text-sm text-muted-foreground">
            RA {form.ra} · {form.curso}
          </p>
        </div>
        <button className="ml-auto rounded-lg border border-primary/60 px-4 py-2 text-sm text-primary-glow hover:bg-primary/10">
          Alterar foto
        </button>
      </div>

      <form
        className="surface mt-5 grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3"
        onSubmit={(e) => {
          e.preventDefault();
          setSaved(true);
          setTimeout(() => setSaved(false), 2500);
        }}
      >
        {fields.map(([label, key]) => (
          <label key={key} className="block text-sm">
            <span className="text-muted-foreground">{label}</span>
            <input
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-input bg-secondary/40 px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
            />
          </label>
        ))}

        <div className="sm:col-span-2 lg:col-span-3 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="rounded-lg brand-gradient px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Salvar alterações
          </button>
          {saved && <span className="text-sm text-success">Dados atualizados com sucesso.</span>}
        </div>
      </form>
    </AppLayout>
  );
}
