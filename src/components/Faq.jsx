import { CONFIG } from "../config.js";
import Reveal from "./Reveal.jsx";

const ITEMS = [
  {
    q: "Precisa pagar?",
    a: () =>
      "A beta é grátis por 4 semanas e sem cartão. Depois, queremos testar uma assinatura opcional paga só pelo organizador, e os jogadores usam de graça. Você decide depois de testar.",
  },
  {
    q: "O jogador precisa criar conta ou pagar?",
    a: () =>
      "O jogador não paga. O Escalaê é um app web pensado para o celular, então abre pelo navegador a partir do link de convite.",
  },
  {
    q: "Continuo usando o grupo do WhatsApp?",
    a: () =>
      "Sim. O WhatsApp segue sendo o lugar da resenha. O Escalaê organiza o que dá trabalho: convite, confirmação, fila de espera e chamada.",
  },
  {
    q: "Quando a beta começa?",
    a: () =>
      `A previsão é versão de testes em ${CONFIG.testesTexto} e beta em ${CONFIG.betaTexto}. Quem está na lista é avisado primeiro e as datas podem mudar.`,
  },
  {
    q: "Para quem é a beta?",
    a: () =>
      `Para ADMs que organizam uma pelada recorrente e querem testar o app na primeira rodada. As vagas são limitadas em ${CONFIG.regiao}.`,
  },
  {
    q: "O que fazem com meus dados?",
    a: () =>
      "Usamos seu contato apenas para falar sobre a beta do Escalaê. Se quiser sair da lista ou apagar seus dados, é só pedir pelo Instagram ou WhatsApp.",
  },
];

export default function Faq() {
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">Dúvidas</span>
          <h2 style={{ marginTop: 14 }}>
            Perguntas <span className="verde">frequentes</span>
          </h2>
        </Reveal>
        <Reveal className="faq-list">
          {ITEMS.map((it) => (
            <details key={it.q}>
              <summary>{it.q}</summary>
              <p>{it.a()}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
