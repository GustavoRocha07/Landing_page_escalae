import { useState } from "react";
import { CONFIG } from "../config.js";
import Reveal from "./Reveal.jsx";

function mensagemTexto(p) {
  return (
    "Oi! Quero entrar na lista de espera da beta do Escalaê.\n\n" +
    `Nome: ${p.nome}\nWhatsApp: ${p.whatsapp}\nLocal: ${p.local}\n` +
    `Dia e horário: ${p.dia_horario}\nJogadores: ${p.jogadores}\n` +
    `Frequência: ${p.frequencia}\nControle atual: ${p.controle_atual}`
  );
}

export default function LeadForm() {
  const [status, setStatus] = useState(null); // { type: "ok" | "err", msg }
  const [sending, setSending] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus(null);

    if (form.elements.website.value) return; // honeypot

    if (!form.checkValidity()) {
      form.reportValidity();
      setStatus({ type: "err", msg: "Confira os campos destacados e aceite o contato para continuar." });
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    delete data.website;
    data.pagina = window.location.href.split("?")[0];
    data.enviado_em = new Date().toISOString();
    const q = new URLSearchParams(window.location.search);
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "ref"].forEach((k) => {
      if (q.get(k)) data[k] = q.get(k);
    });

    setSending(true);
    try {
      if (CONFIG.formEndpoint) {
        const payload = CONFIG.formEndpoint.includes("formsubmit.co")
          ? { _subject: `Lista de espera Escalaê: ${data.nome}`, _template: "table", ...data }
          : data;
        const r = await fetch(CONFIG.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        const resp = await r.json().catch(() => ({}));
        if (!r.ok || resp.success === false || resp.success === "false") {
          throw new Error(resp.message || `http ${r.status}`);
        }
        form.reset();
        setStatus({
          type: "ok",
          msg: "Pronto! Você está na lista. Vamos te chamar pelo WhatsApp quando abrirmos as vagas.",
        });
      } else if (CONFIG.whatsapp) {
        window.open(
          `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagemTexto(data))}`,
          "_blank",
          "noopener"
        );
        setStatus({
          type: "ok",
          msg: "Abrimos o WhatsApp com seus dados. É só enviar a mensagem para confirmar sua vaga na lista.",
        });
      } else if (CONFIG.email) {
        window.location.href =
          `mailto:${CONFIG.email}?subject=${encodeURIComponent("Lista de espera Escalaê")}` +
          `&body=${encodeURIComponent(mensagemTexto(data))}`;
        setStatus({
          type: "ok",
          msg: "Abrimos seu e-mail com os dados. É só enviar para confirmar sua vaga na lista.",
        });
      } else {
        console.warn("Escalaê: defina VITE_FORM_ENDPOINT, VITE_WHATSAPP ou VITE_EMAIL para receber os cadastros.");
        setStatus({
          type: "err",
          msg: `O formulário ainda não está conectado. Fale com a gente pelo Instagram @${CONFIG.instagram}.`,
        });
      }
    } catch (err) {
      console.error("Escalaê · falha ao enviar o formulário:", err);
      const dev = ["localhost", "127.0.0.1", ""].includes(window.location.hostname);
      setStatus({
        type: "err",
        msg:
          `Não conseguimos enviar agora. Tente de novo em instantes ou chame a gente no Instagram @${CONFIG.instagram}.` +
          (dev ? ` [detalhe técnico: ${err.message}]` : ""),
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="form-sec" id="entrar">
      <div className="wrap form-grid">
        <Reveal>
          <span className="eyebrow">Lista de espera</span>
          <h2 style={{ marginTop: 14 }}>
            Organiza pelada?
            <br />
            <span className="verde">Garanta sua vaga.</span>
          </h2>
          <p className="lead" style={{ marginTop: 14 }}>
            Leva menos de um minuto. Priorizamos ADMs que organizam uma pelada recorrente em {CONFIG.regiao}.
          </p>
          <ul className="perks">
            <li>Beta grátis de 4 semanas, sem cartão</li>
            <li>Primeira pelada organizada com a gente por perto</li>
            <li>Jogadores do seu grupo usam de graça</li>
          </ul>
        </Reveal>

        <Reveal as="form" onSubmit={onSubmit} noValidate>
          <div className="field">
            <label htmlFor="nome">Seu nome</label>
            <input id="nome" name="nome" type="text" autoComplete="name" placeholder="Como te chamam na pelada" required minLength={2} />
          </div>
          <div className="field">
            <label htmlFor="whats">WhatsApp</label>
            <input id="whats" name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="(00) 00000-0000" required minLength={10} />
          </div>
          <div className="field">
            <label htmlFor="local">Cidade ou bairro onde a pelada acontece</label>
            <input id="local" name="local" type="text" placeholder="Ex.: Asa Norte" required />
          </div>
          <div className="two">
            <div className="field">
              <label htmlFor="quando">Dia e horário</label>
              <input id="quando" name="dia_horario" type="text" placeholder="Ex.: quinta, 20h" required />
            </div>
            <div className="field">
              <label htmlFor="qtd">Nº de jogadores</label>
              <input id="qtd" name="jogadores" type="number" inputMode="numeric" min={2} max={60} placeholder="Ex.: 12" required />
            </div>
          </div>
          <div className="field">
            <label htmlFor="freq">Com que frequência a pelada acontece?</label>
            <select id="freq" name="frequencia" required defaultValue="">
              <option value="" disabled>Selecione</option>
              <option>Toda semana</option>
              <option>A cada 15 dias</option>
              <option>De vez em quando</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="ctrl">Como você controla as confirmações hoje?</label>
            <select id="ctrl" name="controle_atual" required defaultValue="">
              <option value="" disabled>Selecione</option>
              <option>Grupo de WhatsApp</option>
              <option>Lista anotada ou planilha</option>
              <option>Outro app</option>
              <option>Não controlo</option>
            </select>
          </div>

          <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

          <label className="consent">
            <input type="checkbox" name="consentimento" required />
            <span>
              Concordo em ser contatado(a) pelo WhatsApp sobre a beta do Escalaê. Uso seus dados só para isso e
              você pode pedir a exclusão quando quiser.
            </span>
          </label>

          <button className="btn btn-primary" type="submit" disabled={sending}>
            {sending ? "Enviando…" : "Entrar na lista de espera"}
          </button>
          {status && (
            <div className={`status ${status.type}`} role="status" aria-live="polite">
              {status.msg}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
