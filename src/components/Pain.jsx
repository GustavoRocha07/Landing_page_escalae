import Reveal from "./Reveal.jsx";

const CARDS = [
  {
    icon: "💬",
    title: "O grupo apita",
    text: "Dezenas de mensagens para descobrir quantos confirmaram de verdade.",
    msg: "“vou ver e te falo”",
  },
  {
    icon: "🙈",
    title: "O jogador que nunca confirma",
    text: "Você cobra, espera e fecha a lista na última hora, sem saber se vai fechar o time.",
    msg: "“depois eu confirmo”",
  },
  {
    icon: "🚨",
    title: "Faltou um em cima da hora",
    text: "Alguém desiste e você sai caçando substituto no privado, na correria.",
    msg: "“alguém pra hoje?”",
  },
];

export default function Pain() {
  return (
    <section className="pain">
      <div className="wrap">
        <Reveal className="pain-head">
          <span className="eyebrow">A vida do ADM</span>
          <h2>
            Organizar pelada é <span className="verde">trabalho de verdade.</span>
          </h2>
          <p className="lead">
            Quem é ADM sabe: o jogo é a parte fácil. O difícil é saber quem vem, quem some e quem cobre a vaga.
          </p>
        </Reveal>
        <div className="cards">
          {CARDS.map((c) => (
            <Reveal as="article" className="card" key={c.title}>
              <div className="ico" aria-hidden="true">{c.icon}</div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <span className="msg">{c.msg}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
