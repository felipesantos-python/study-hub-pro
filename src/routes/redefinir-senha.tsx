import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import logoAsset from "@/assets/logo.png.asset.json";
const logo = logoAsset.url;

export const Route = createFileRoute("/redefinir-senha")({
  head: () => ({
    meta: [
      { title: "Redefinir senha — Easy Training" },
      {
        name: "description",
        content: "Redefina a senha da sua conta Easy Training usando o código de verificação enviado por e-mail.",
      },
      { property: "og:title", content: "Redefinir senha — Easy Training" },
      { property: "og:description", content: "Recupere o acesso ao portal acadêmico Easy Training." },
    ],
  }),
  component: ResetPage,
});

function ResetPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const [msg, setMsg] = useState("");

  return (
    <div className="flex min-h-screen items-center justify-center px-5 py-10">
      <div className="w-full max-w-md surface p-7 glow">
        <div className="flex flex-col items-center text-center">
          <img src={logo} alt="Easy Training" width={64} height={64} className="h-14 w-14" loading="lazy" />
          <h1 className="mt-3 text-xl font-semibold">Redefinir senha</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Enviamos um código de verificação para o seu e-mail cadastrado.
          </p>
        </div>

        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (!email.includes("@") || code.length < 4 || pass.length < 6) {
              setMsg("Preencha e-mail válido, código (4+ dígitos) e senha com 6+ caracteres.");
              return;
            }
            setMsg("Senha redefinida com sucesso! Redirecionando para o login...");
            setTimeout(() => navigate({ to: "/" }), 1400);
          }}
        >
          <Field label="E-mail" value={email} onChange={setEmail} type="email" placeholder="seu.nome@aluno.uscs.edu.br" />
          <Field label="Código de verificação" value={code} onChange={setCode} placeholder="123456" />
          <Field
            label="Nova senha"
            value={pass}
            onChange={setPass}
            type={show ? "text" : "password"}
            placeholder="••••••••"
          />

          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <input
              type="checkbox"
              checked={show}
              onChange={(e) => setShow(e.target.checked)}
              className="h-4 w-4 accent-[oklch(0.62_0.2_256)]"
            />
            Mostrar senha
          </label>

          {msg && <p className="text-sm text-primary-glow">{msg}</p>}

          <button
            type="submit"
            className="w-full rounded-lg brand-gradient px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Confirmar
          </button>
        </form>

        <Link to="/" className="mt-5 block text-center text-sm text-muted-foreground hover:text-foreground">
          Voltar ao login
        </Link>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="text-muted-foreground">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-lg border border-input bg-secondary/40 px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
      />
    </label>
  );
}
