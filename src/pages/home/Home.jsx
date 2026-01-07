import S from "./home.module.scss";
import Saude from "../../assets/saude.png";
import Medico from "../../assets/medico.png";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>

      {/* HERO */}
      <section className={S.hero}>
        <div className={S.content}>
          <div>
            <img src={Saude} alt="imagem informativa de saude para todos" />
          </div>

          <h1>Saúde e cuidado sem barreiras</h1>

          <p className={S.text}>
            Um projeto dedicado a oferecer atendimento médico e odontológico
            gratuito para pessoas que mais precisam na nossa comunidade.
          </p>

          <div className={S.boxButton}>
            <Link to="/voluntario">Seja Voluntário</Link>
            <a href="">Como Ajudar</a>
          </div>
        </div>

        <div className={S.imgMedico}>
          <img src={Medico} alt="Imagem de um medico voluntário" />
        </div>
      </section>



      {/* MISSÃO */}
      <section className={S.missao}>
        <h2>Nossa Missão</h2>

        <p className={S.missao_text}>
          Transformar vidas através do acesso universal à saúde de qualidade
        </p>

        <div className={S.missao_cards}>
          <article className={S.missao_card}>
            <h3>Acesso Equitativo</h3>
            <p>
              Garantir que todos tenham acesso
              a cuidados de saúde de qualidade,
              independentemente de sua condição financeira.
            </p>
          </article>

          <article className={S.missao_card}>
            <h3>Comunidade Forte</h3>
            <p>
              Construir uma rede de profissionais
              e organizações comprometidas
              com a promoção da saúde.
            </p>
          </article>

          <article className={S.missao_card}>
            <h3>Bem-estar Total</h3>
            <p>
              Oferecer atendimento integral que promove
              a saúde física, mental e emocional.
            </p>
          </article>
        </div>
      </section>



      {/* IMPACTO → seção separada */}
      <section className={S.impacto}>
        <h2>Nosso Impacto</h2>

        <p className={S.impacto_text}>
          Transformando a saúde de nossa comunidade, um paciente de cada vez
        </p>

        <div className={S.impacto_cards}>
          <article className={S.impacto_card}>
            <h3>2,500+</h3>
            <p>Pessoas Atendidas</p>
          </article>

          <article className={S.impacto_card}>
            <h3>150+</h3>
            <p>Profissionais Voluntários</p>
          </article>

          <article className={S.impacto_card}>
            <h3>98%</h3>
            <p>Satisfação dos Pacientes</p>
          </article>

          <article className={S.impacto_card}>
            <h3>5+</h3>
            <p>Anos de Dedicação</p>
          </article>
        </div>
      </section>

    </main>
  );
}
