import { Link } from "react-router-dom";
import { FiClipboard, FiHeart, FiPhoneCall, FiSmile, FiUsers } from "react-icons/fi";
import S from "./home.module.scss";
import saude from "../../assets/saude.png";
import medicoPng from "../../assets/medico.png";
import medicoWebp from "../../assets/medico.webp";

const MISSAO = [
  {
    icon: FiHeart,
    title: "Acesso Equitativo",
    text: "Garantir que todos tenham acesso a cuidados de saúde de qualidade, independentemente de sua condição financeira.",
  },
  {
    icon: FiUsers,
    title: "Comunidade Forte",
    text: "Construir uma rede de profissionais e organizações comprometidas com a promoção da saúde.",
  },
  {
    icon: FiSmile,
    title: "Bem-estar Total",
    text: "Oferecer atendimento integral que promove a saúde física, mental e emocional.",
  },
];

const IMPACTO = [
  { value: "2.500+", label: "Pessoas atendidas" },
  { value: "150+", label: "Profissionais voluntários" },
  { value: "98%", label: "Satisfação dos pacientes" },
  { value: "5+", label: "Anos de dedicação" },
];

const PASSOS = [
  {
    icon: FiClipboard,
    title: "Faça sua inscrição",
    text: "Preencha o formulário com seus dados e sua área de atuação.",
  },
  {
    icon: FiPhoneCall,
    title: "Converse com a equipe",
    text: "Entramos em contato para conhecer você e combinar sua disponibilidade.",
  },
  {
    icon: FiHeart,
    title: "Comece a atender",
    text: "Participe dos atendimentos gratuitos na sua comunidade.",
  },
];

export default function Home() {
  return (
    <>
      <title>Médicos & Dentistas Solidários</title>

      <section className={S.hero}>
        <div className={S.heroText}>
          <img src={saude} alt="Saúde para todos" width="245" height="56" />
          <h1>Saúde e cuidado sem barreiras</h1>
          <p>
            Um projeto dedicado a oferecer atendimento médico e odontológico
            gratuito para pessoas que mais precisam na nossa comunidade.
          </p>
          <div className={S.actions}>
            <Link to="/voluntario" className="button">
              Seja Voluntário
            </Link>
            <Link to="/#como-ajudar" className="button buttonOutline">
              Como Ajudar
            </Link>
          </div>
        </div>

        <picture className={S.heroImage}>
          <source srcSet={medicoWebp} type="image/webp" />
          <img
            src={medicoPng}
            alt="Médico voluntário sorrindo, de jaleco e estetoscópio"
            width="616"
            height="585"
            fetchPriority="high"
          />
        </picture>
      </section>

      <section className={S.missao}>
        <div className={S.inner}>
          <h2>Nossa Missão</h2>
          <p className={S.lead}>
            Transformar vidas através do acesso universal à saúde de qualidade
          </p>
          <div className={S.cards}>
            {MISSAO.map(({ icon: Icon, title, text }) => (
              <article key={title} className={S.missaoCard}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={S.inner}>
        <h2>Nosso Impacto</h2>
        <p className={S.lead}>
          Transformando a saúde de nossa comunidade, um paciente de cada vez
        </p>
        <dl className={S.impacto}>
          {IMPACTO.map(({ value, label }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="como-ajudar" className={S.ajudar}>
        <div className={S.inner}>
          <h2>Como Ajudar</h2>
          <p className={S.lead}>
            Médicos e dentistas podem participar em três passos
          </p>
          <ol className={S.cards}>
            {PASSOS.map(({ icon: Icon, title, text }) => (
              <li key={title} className={S.passo}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <Link to="/voluntario" className="button">
            Quero me inscrever
          </Link>
        </div>
      </section>
    </>
  );
}
