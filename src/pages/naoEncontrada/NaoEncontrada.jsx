import { Link } from "react-router-dom";
import S from "./naoEncontrada.module.scss";

export default function NaoEncontrada() {
  return (
    <section className={S.container}>
      <title>Página não encontrada | Médicos & Dentistas</title>
      <p className={S.code}>404</p>
      <h1>Página não encontrada</h1>
      <p>O endereço pode ter mudado ou sido digitado com algum erro.</p>
      <Link to="/" className="button">
        Voltar ao início
      </Link>
    </section>
  );
}
