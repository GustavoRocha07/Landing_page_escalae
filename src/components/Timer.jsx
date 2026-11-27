import { CONFIG } from "../config.js";
import { useCountdown } from "../hooks/useCountdown.js";
import Reveal from "./Reveal.jsx";

const pad = (n) => String(n).padStart(2, "0");

export default function Timer() {
  const t = useCountdown(CONFIG.testesData);

  return (
    <Reveal as="aside" className={`timer-card${t.done ? " done" : ""}`} aria-label="Contagem regressiva">
      <p className="label">{CONFIG.rotuloTimer}</p>
      <p className="sub">Quem entra na lista agora pode participar das primeiras peladas no app.</p>
      <div className="timer" role="timer" aria-live="off">
        <div className="tbox"><b>{pad(t.d)}</b><span>dias</span></div>
        <div className="tbox"><b>{pad(t.h)}</b><span>horas</span></div>
        <div className="tbox"><b>{pad(t.m)}</b><span>min</span></div>
        <div className="tbox s"><b>{pad(t.s)}</b><span>seg</span></div>
      </div>
      <p className="timer-done">Os testes começaram! Entre na lista para a beta.</p>
      <p className="note">Data estimada. Avisamos todos da lista se mudar.</p>
    </Reveal>
  );
}
