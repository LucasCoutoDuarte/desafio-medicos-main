import S from "./sejaVoluntario.module.scss";

export default function SejaVoluntario() {
  return (
    <div className={S.container}>

      {/* Título */}
      <section className={S.headerSection}>
        <h1>Seja Voluntário</h1>
        <p>Junte-se a nós e faça a diferença na vida de pessoas que precisam</p>
      </section>

      {/* CARDS */}
      <section className={S.cardsSection}>
        <div className={S.card}>
          <h2>Impacto Direto</h2>
          <p>
            Sua dedicação salva vidas e
            <br />
            transforma comunidades.
          </p>
        </div>

        <div className={S.card}>
          <h2>Crescimento Pessoal</h2>
          <p>
            Desenvolva habilidades e cresça
            <br />
            profissionalmente.
          </p>
        </div>

        <div className={S.card}>
          <h2>Comunidade</h2>
          <p>
            Faça parte de uma rede de
            <br />
            profissionais comprometidos.
          </p>
        </div>
      </section>

      {/* FORMULÁRIO */}
      <section className={S.formSection}>
        <div className={S.formBox}>
          <h3>Inscrição para Voluntários</h3>

          <label>Dados Pessoais</label>

          <div className={S.row}>
            <input type="text" placeholder="Seu Nome *" />
            <input type="email" placeholder="Seu Email *" />
          </div>

          <input type="text" placeholder="Seu Telefone *" />

          <label>Mensagem Adicional</label>
          <textarea placeholder="Conte-nos porque você quer ser voluntário..." />

          <p className={S.infoText}>
            Entraremos em contato para mais informações
          </p>

          <button className={S.button}>Enviar Inscrição</button>
        </div>
      </section>

    </div>
  );
}
