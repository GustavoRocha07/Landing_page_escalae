import { LOGO } from "../config.js";

export default function Header() {
  return (
    <header className="top">
      <div className="wrap">
        <a href="#topo" aria-label="Escalaê, voltar ao topo">
          <img className="logo-img" src={LOGO} alt="Escalaê" width="146" height="30" />
        </a>
        <a className="btn btn-primary" href="#entrar">
          Entrar na lista
        </a>
      </div>
    </header>
  );
}
