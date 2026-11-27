import { useEffect, useState } from "react";

// Botão fixo no celular: aparece depois do topo e some quando o formulário está na tela.
export default function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    function check() {
      const hero = document.getElementById("hero");
      const form = document.getElementById("entrar");
      if (!hero || !form) return;
      const heroBottom = hero.getBoundingClientRect().bottom;
      const fr = form.getBoundingClientRect();
      const emForm = fr.top < window.innerHeight * 0.8 && fr.bottom > 0;
      setShow(heroBottom < 0 && !emForm);
    }
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    check();
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  return (
    <div className={`sticky-cta${show ? " show" : ""}`}>
      <a className="btn btn-primary" href="#entrar">Entrar na lista de espera</a>
    </div>
  );
}
