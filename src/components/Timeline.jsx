import { CONFIG } from "../config.js";
import Reveal from "./Reveal.jsx";

export default function Timeline() {
  return (
    <section className="line-sec" id="beta">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">O caminho até a beta</span>
          <h2>
            Entre agora e <span className="verde">jogue primeiro.</span>
          </h2>
        </Reveal>

        <div className="steps">
          <Reveal as="article" className="step now">
            <span className="when">Agora</span>
            <h3>Lista de espera</h3>
            <p>
              Você entra na lista e conta como organiza sua pelada hoje. Isso ajuda a construir o app do jeito
              que o ADM precisa.
            </p>
          </Reveal>
          <Reveal as="article" className="step">
            <span className="when">Previsão: {CONFIG.testesTexto}</span>
            <h3>Versão de testes</h3>
            <p>Um grupo pequeno de ADMs usa o app em peladas reais e dá feedback direto para a gente.</p>
          </Reveal>
          <Reveal as="article" className="step">
            <span className="when">Previsão: {CONFIG.betaTexto}</span>
            <h3>Beta grátis</h3>
            <p>
              Quatro semanas, sem cartão, para ADMs de {CONFIG.regiao} organizarem a primeira pelada no app.
            </p>
          </Reveal>
        </div>
        <Reveal as="p" className="fine">
          As datas são previsões e podem mudar. Quem está na lista é avisado primeiro.
        </Reveal>
      </div>
    </section>
  );
}
