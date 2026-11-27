import { useRef, useState } from "react";
import Reveal from "./Reveal.jsx";
import AppScreens from "./AppScreens.jsx";

const STEPS = [
  { title: "Agende a pelada", desc: "Nome, data, local, limite de vagas, custo e prazo de cancelamento." },
  { title: "Mande o convite", desc: "Convide amigos pelo grupo e deixe a pelada visível só por convite." },
  { title: "Confirmação e fila de espera", desc: "Veja confirmados, fila de espera e vagas disponíveis. O jogador cancela até o prazo." },
  { title: "Chamada no dia do jogo", desc: "A lista abre 1 hora antes. Marque a chegada e adicione avulsos de última hora." },
];

export default function HowItWorks() {
  const [tab, setTab] = useState(0);
  const refs = useRef([]);

  function select(i, focus) {
    setTab(i);
    if (focus) refs.current[i]?.focus();
  }

  function onKeyDown(e, i) {
    let n = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (i + 1) % STEPS.length;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") n = (i - 1 + STEPS.length) % STEPS.length;
    if (n !== null) {
      e.preventDefault();
      select(n, true);
    }
  }

  return (
    <section id="como">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">Como funciona</span>
          <h2>
            Do agendamento à chamada,
            <br />
            <span className="verde">num só lugar.</span>
          </h2>
        </Reveal>

        <div className="how-grid">
          <Reveal className="tabs" role="tablist" aria-label="Etapas do Escalaê">
            {STEPS.map((s, i) => (
              <button
                key={s.title}
                ref={(el) => (refs.current[i] = el)}
                id={`t${i}`}
                className="tab"
                role="tab"
                type="button"
                aria-selected={tab === i}
                aria-controls={tab === i ? `p${i}` : undefined}
                tabIndex={tab === i ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                <span className="n">{i + 1}</span>
                <span>
                  <strong>{s.title}</strong>
                  <small>{s.desc}</small>
                </span>
              </button>
            ))}
          </Reveal>

          <Reveal className="how-visual">
            <AppScreens key={tab} step={tab} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
