import { useEffect, useState } from "react";

function calc(alvo) {
  let diff = alvo - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { done: true, d: 0, h: 0, m: 0, s: 0 };
  }
  const d = Math.floor(diff / 86400000);
  diff %= 86400000;
  const h = Math.floor(diff / 3600000);
  diff %= 3600000;
  const m = Math.floor(diff / 60000);
  diff %= 60000;
  const s = Math.floor(diff / 1000);
  return { done: false, d, h, m, s };
}

// O primeiro valor é fixo (igual no build e no navegador) para a hidratação não divergir.
// Logo depois de montar, o efeito calcula o tempo real.
const INICIAL = { done: false, d: 0, h: 0, m: 0, s: 0 };

export function useCountdown(iso) {
  const alvo = new Date(iso).getTime();
  const [t, setT] = useState(INICIAL);

  useEffect(() => {
    setT(calc(alvo));
    const id = setInterval(() => {
      const n = calc(alvo);
      setT(n);
      if (n.done) clearInterval(id);
    }, 1000);
    return () => clearInterval(id);
  }, [alvo]);

  return t;
}
