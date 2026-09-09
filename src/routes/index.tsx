import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import logoAsset from "@/assets/logo.png.asset.json";
const logo = logoAsset.url;
import studentPhoto from "@/assets/student.jpg";
import { student, support } from "@/lib/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Easy Training — Portal Acadêmico do Aluno" },
      {
        name: "description",
        content:
          "Acesse o Easy Training: notas, faltas, calendário, atividades e materiais das suas matérias em um só portal.",
      },
      { property: "og:title", content: "Easy Training — Portal Acadêmico do Aluno" },
      {
        property: "og:description",
        content: "Entre no portal Easy Training e acompanhe notas, faltas, calendário e atividades.",
      },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 py-10">
      <div className="w-full max-w-md surface p-7 glow">
        <div className="flex flex-col items-center text-center">
          <img src={logo} alt="Easy Training" width={72} height={72} className="h-16 w-16" />
          <h1 className="mt-3 text-2xl font-semibold brand-text">Easy Training</h1>
          <p className="mt-1 text-sm text-muted-foreground">Portal acadêmico e de gestão de estudos</p>
        </div>

        {step === 1 ? (
          <form
            className="mt-7 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (!email.trim().includes("@")) {
                setError("Informe um e-mail válido.");
                return;
              }
              setError("");
              setStep(2);
            }}
          >
            <label className="block text-sm">
              <span className="text-muted-foreground">E-mail</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu.nome@aluno.uscs.edu.br"
                className="mt-1.5 w-full rounded-lg border border-input bg-secondary/40 px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
              />
            </label>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-lg brand-gradient px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Continuar
            </button>

            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="h-px flex-1 bg-border" /> ou continue com{" "}
              <span className="h-px flex-1 bg-border" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="rounded-lg border border-border bg-secondary/40 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-secondary"
              >
                G · Google
              </button>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="rounded-lg border border-border bg-secondary/40 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-secondary"
              >
                 · Apple
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigate({ to: "/perfil" })}
              className="w-full rounded-lg border border-primary/60 px-4 py-2.5 text-sm font-semibold text-primary-glow transition-colors hover:bg-primary/10"
            >
              Criar Conta
            </button>
          </form>
        ) : (
          <form
            className="mt-7 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (password.length < 4) {
                setError("A senha deve ter pelo menos 4 caracteres.");
                return;
              }
              navigate({ to: "/dashboard" });
            }}
          >
            <div className="flex items-center gap-3 rounded-xl border border-border bg-secondary/40 p-3">
              <img
                src={studentPhoto}
                alt={student.name}
                width={512}
                height={512}
                loading="lazy"
                className="h-11 w-11 rounded-full object-cover ring-2 ring-primary/60"
              />
              <div>
                <p className="text-sm font-semibold">{student.name}</p>
                <p className="text-xs text-muted-foreground">{email || student.email}</p>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="ml-auto text-xs text-primary-glow"
              >
                Trocar
              </button>
            </div>

            <label className="block text-sm">
              <span className="text-muted-foreground">Senha</span>
              <input
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 w-full rounded-lg border border-input bg-secondary/40 px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
              />
            </label>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-muted-foreground">
                <input
                  type="checkbox"
                  checked={show}
                  onChange={(e) => setShow(e.target.checked)}
                  className="h-4 w-4 accent-[oklch(0.62_0.2_256)]"
                />
                Mostrar senha
              </label>
              <Link to="/redefinir-senha" className="text-primary-glow">
                Esqueceu a senha?
              </Link>
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-lg brand-gradient px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Continuar
            </button>
          </form>
        )}
      </div>

      <p className="mt-6 max-w-md text-center text-xs text-muted-foreground">
        Suporte: {support.email} · {support.phone}
        <br />
        Desenvolvido por: {support.credits}
      </p>
    </div>
  );
}
