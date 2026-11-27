import { useState } from "react";

const BASE = import.meta.env.BASE_URL;

// Telas reais do app (versão em desenvolvimento, com dados de teste), agrupadas por etapa.
const SCREENS = [
  // 0 · Agende a pelada
  [
    {
      src: "01-home",
      alt: "Tela inicial do app com o painel de comando do grupo e o botão Agendar pelada",
      cap: "No painel do grupo, o ADM toca em Agendar pelada.",
    },
    {
      src: "03-agendar-1",
      alt: "Tela Agendar nova pelada com nome, data e hora, estado, município e local",
      cap: "Nome, data e hora, local e quadra da pelada.",
    },
    {
      src: "04-agendar-2",
      alt: "Tela Agendar nova pelada com limite de vagas, custo, prazo de cancelamento e visibilidade",
      cap: "Limite de vagas, custo, prazo para cancelar e quem pode ver.",
    },
  ],
  // 1 · Convite
  [
    {
      src: "02-grupo",
      alt: "Tela do grupo com os botões Marcar nova pelada, Criar novo grupo e Convidar amigo",
      cap: "Na tela do grupo, o ADM convida amigos e marca novas peladas.",
    },
  ],
  // 2 · Confirmação e fila de espera
  [
    {
      src: "06-detalhes-pelada",
      alt: "Tela de detalhes da pelada com confirmados, fila de espera, vagas disponíveis e prazo de cancelamento",
      cap: "Confirmados, fila de espera e vagas disponíveis em um só lugar.",
    },
  ],
  // 3 · Chamada
  [
    {
      src: "05-chamada-bloqueada",
      alt: "Tela da chamada com contagem regressiva para a abertura da lista de presença",
      cap: "A chamada abre 1 hora antes do jogo, com contagem regressiva.",
    },
    {
      src: "07-chamada",
      alt: "Tela da chamada com confirmados aguardando chegada e o botão Marcar chegada",
      cap: "Marque a chegada de cada confirmado. Quem entra vai para a ordem da quadra.",
    },
    {
      src: "08-avulso",
      alt: "Janela para adicionar jogador avulso com nome e posição principal",
      cap: "Chegou alguém de última hora? Adicione como avulso.",
    },
  ],
];

export default function AppScreens({ step }) {
  const items = SCREENS[step];
  const [i, setI] = useState(0);
  const cur = items[i];
  const multi = items.length > 1;

  const go = (n) => setI((n + items.length) % items.length);

  return (
    <div className="phone-wrap" role="tabpanel" id={`p${step}`} aria-labelledby={`t${step}`}>
      <div className="phone">
        <img
          key={cur.src}
          className="app-shot"
          src={`${BASE}telas/${cur.src}.webp`}
          alt={cur.alt}
          width="378"
          height="771"
        />
      </div>

      <p className="shot-cap" aria-live="polite">{cur.cap}</p>

      {multi && (
        <div className="shot-nav">
          <button type="button" className="shot-arrow" aria-label="Tela anterior" onClick={() => go(i - 1)}>
            ‹
          </button>
          <div className="dots">
            {items.map((it, k) => (
              <button
                key={it.src}
                type="button"
                className="dot"
                aria-label={`Tela ${k + 1} de ${items.length}`}
                aria-current={k === i}
                onClick={() => setI(k)}
              />
            ))}
          </div>
          <button type="button" className="shot-arrow" aria-label="Próxima tela" onClick={() => go(i + 1)}>
            ›
          </button>
        </div>
      )}

      <p className="hint">Telas reais do app em desenvolvimento, com dados de teste.</p>
    </div>
  );
}
