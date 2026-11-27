import { CONFIG } from "../config.js";
import Reveal from "./Reveal.jsx";
import Timer from "./Timer.jsx";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <svg
        className="pitch"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        fill="none"
        stroke="#00C853"
        strokeOpacity=".16"
        strokeWidth="2"
      >
        <rect x="40" y="40" width="1120" height="720" rx="6" />
        <line x1="600" y1="40" x2="600" y2="760" />
        <circle cx="600" cy="400" r="110" />
        <rect x="40" y="250" width="170" height="300" />
        <rect x="990" y="250" width="170" height="300" />
      </svg>

      <div className="wrap hero-grid">
        <Reveal>
          <span className="badge">
            <i /> Lista de espera aberta · Beta grátis para ADMs
          </span>
          <h1>
            Sua pelada,
            <br />
            <span className="verde">sem confusão.</span>
          </h1>
          <p className="lead">
            O app para o <strong>ADM da pelada</strong> organizar convite, confirmação de presença, fila de
            espera e chamada em um link. Chega de contar “eu vou” no grupo do WhatsApp.
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" href="#entrar">Quero entrar na lista →</a>
            <a className="btn btn-ghost" href="#como">Ver como vai funcionar</a>
          </div>
          <ul className="chips">
            <li>Beta grátis de 4 semanas</li>
            <li>Sem cartão</li>
            <li>Vagas limitadas em {CONFIG.regiao}</li>
          </ul>
        </Reveal>

        <Timer />
      </div>
    </section>
  );
}
