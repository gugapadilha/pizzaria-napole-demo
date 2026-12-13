import { BASE_PATH } from "@/lib/site-config";

export default function NotFound() {
  return (
    <main className="container section" style={{ minHeight: "60vh", display: "grid", placeContent: "center", gap: 16, textAlign: "center" }}>
      <p className="kicker">Página não encontrada</p>
      <h1 style={{ fontSize: "var(--step-3)" }}>Essa fatia não está no rodízio.</h1>
      <p>
        <a className="btn btn--primary" href={`${BASE_PATH}/`}>
          Voltar para o início
        </a>
      </p>
    </main>
  );
}
