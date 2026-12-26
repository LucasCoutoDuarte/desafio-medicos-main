import { Link } from "react-router-dom";
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import S from "./footer.module.scss";
import logo from "../../assets/logo.png";

export default function Footer() {
  return (
    <footer className={S.footer}>
      <div className={S.content}>
        <div className={S.about}>
          <Link to="/" className={S.brand}>
            <img src={logo} alt="" width="36" height="36" />
            Médicos & Dentistas
          </Link>
          <p>Saúde e cuidado sem barreiras para toda a comunidade.</p>
        </div>

        <div>
          <h2>Contato</h2>
          <ul>
            <li>
              <FiMail aria-hidden="true" /> contato@medico-dentista.org
            </li>
            <li>
              <FiPhone aria-hidden="true" /> (11) 3000-0000
            </li>
            <li>
              <FiMapPin aria-hidden="true" /> São Paulo, Brasil
            </li>
          </ul>
        </div>

        <div>
          <h2>Desenvolvimento</h2>
          <ul>
            <li>
              <a href="https://www.linkedin.com/in/lucascoutodev/">
                <FiLinkedin aria-hidden="true" /> LinkedIn
              </a>
            </li>
            <li>
              <a href="https://github.com/LucasCoutoDuarte">
                <FiGithub aria-hidden="true" /> GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>

      <p className={S.copy}>
        Projeto de portfólio de Lucas Couto Duarte. A organização, os contatos e
        os números exibidos são fictícios.
      </p>
    </footer>
  );
}
