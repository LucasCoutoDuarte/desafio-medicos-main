import VolunteerForm from "./VolunteerForm";
import S from "./sejaVoluntario.module.scss";

const BENEFICIOS = [
  {
    title: "Impacto Direto",
    text: "Sua dedicação salva vidas e transforma comunidades.",
  },
  {
    title: "Crescimento Pessoal",
    text: "Desenvolva habilidades e cresça profissionalmente.",
  },
  {
    title: "Comunidade",
    text: "Faça parte de uma rede de profissionais comprometidos.",
  },
];

export default function SejaVoluntario() {
  return (
    <>
      <title>Seja Voluntário | Médicos & Dentistas</title>

      <section className={S.intro}>
        <h1>Seja Voluntário</h1>
        <p>Junte-se a nós e faça a diferença na vida de pessoas que precisam</p>

        <div className={S.cards}>
          {BENEFICIOS.map(({ title, text }) => (
            <article key={title} className={S.card}>
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={S.formSection} aria-labelledby="titulo-inscricao">
        <VolunteerForm />
      </section>
    </>
  );
}
