import { useEffect, useRef, useState } from "react";
import { FiCheckCircle } from "react-icons/fi";
import Field from "../../components/field/Field";
import { isDemoMode, submitVolunteer } from "../../services/volunteers";
import {
  EMPTY_FORM,
  PROFISSOES,
  formatPhone,
  validateVolunteer,
} from "../../utils/volunteerForm";
import S from "./sejaVoluntario.module.scss";

export default function VolunteerForm() {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const successRef = useRef(null);

  // O formulário some no sucesso; mover o foco avisa quem usa leitor de tela.
  useEffect(() => {
    if (status === "success") successRef.current.focus();
  }, [status]);

  function handleChange({ target: { name, value } }) {
    setValues((current) => ({
      ...current,
      [name]: name === "telefone" ? formatPhone(value) : value,
    }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const found = validateVolunteer(values);
    setErrors(found);

    const [firstInvalid] = Object.keys(found);
    if (firstInvalid) {
      form.elements[firstInvalid].focus();
      return;
    }

    setStatus("sending");
    try {
      await submitVolunteer(values);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function startOver() {
    setValues(EMPTY_FORM);
    setStatus("idle");
  }

  if (status === "success") {
    return (
      <div className={`${S.formBox} ${S.success}`}>
        <FiCheckCircle aria-hidden="true" />
        <h2 id="titulo-inscricao" ref={successRef} tabIndex={-1}>
          {isDemoMode() ? "Demonstração concluída" : "Inscrição enviada!"}
        </h2>
        <p>
          {isDemoMode()
            ? "O formulário foi validado, mas nenhum dado foi enviado ou guardado: este é um projeto de portfólio."
            : "Obrigado por querer ajudar. Entraremos em contato em breve."}
        </p>
        <button type="button" className="button" onClick={startOver}>
          Fazer outra inscrição
        </button>
      </div>
    );
  }

  const fieldProps = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: handleChange,
  });

  return (
    <form className={S.formBox} onSubmit={handleSubmit} noValidate>
      <h2 id="titulo-inscricao">Inscrição para Voluntários</h2>
      {isDemoMode() && (
        <p className={S.demo}>
          Modo demonstração: os dados preenchidos não são enviados.
        </p>
      )}

      <Field label="Nome completo" autoComplete="name" required {...fieldProps("nome")} />
      <Field label="E-mail" type="email" autoComplete="email" required {...fieldProps("email")} />
      <div className={S.row}>
        <Field
          label="Telefone"
          type="tel"
          autoComplete="tel-national"
          placeholder="(11) 90000-0000"
          required
          {...fieldProps("telefone")}
        />
        <Field label="Área de atuação" as="select" required {...fieldProps("profissao")}>
          <option value="">Selecione</option>
          {PROFISSOES.map((profissao) => (
            <option key={profissao}>{profissao}</option>
          ))}
        </Field>
      </div>
      <Field
        label="Mensagem"
        as="textarea"
        rows={4}
        placeholder="Conte por que você quer ser voluntário"
        {...fieldProps("mensagem")}
      />

      {status === "error" && (
        <p className={S.submitError} role="alert">
          Não foi possível enviar sua inscrição. Seus dados continuam aqui:
          tente novamente em instantes.
        </p>
      )}

      <button className="button" aria-disabled={status === "sending"}>
        {status === "sending" ? "Enviando..." : "Enviar Inscrição"}
      </button>
    </form>
  );
}
