import { renderToString } from "react-dom/server";
import App from "./App.jsx";

// Usado só no build: gera o HTML da página para o Google e para quem abre sem JavaScript.
export function render() {
  return renderToString(<App />);
}
