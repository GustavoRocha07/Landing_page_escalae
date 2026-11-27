// Configuração central da landing. Edite aqui ou use variáveis de ambiente (.env).
export const CONFIG = {
  // Data estimada do início da versão de testes (fuso de Brasília, -03:00)
  testesData: "2027-01-07T19:00:00-03:00",
  testesTexto: "janeiro de 2027",
  betaTexto: "março de 2027",
  rotuloTimer: "Início dos testes · previsão",
  regiao: import.meta.env.VITE_REGIAO || "sua região",
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || "https://formsubmit.co/ajax/uxxcontato@gmail.com",
  whatsapp: import.meta.env.VITE_WHATSAPP || "",
  email: import.meta.env.VITE_EMAIL || "",
  instagram: "escalaefut",
};

export const LOGO = `${import.meta.env.BASE_URL}logo_escala_e.svg`;
