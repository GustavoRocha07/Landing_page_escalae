import { CONFIG, LOGO } from "../config.js";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <img className="logo-img" src={LOGO} alt="Escalaê" width="146" height="30" />
        <p>App em desenvolvimento · Sua pelada, sem confusão.</p>
        <p>
          Siga no Instagram:{" "}
          <a href={`https://www.instagram.com/${CONFIG.instagram}/`} target="_blank" rel="noopener noreferrer">
            @{CONFIG.instagram}
          </a>
        </p>
      </div>
    </footer>
  );
}
