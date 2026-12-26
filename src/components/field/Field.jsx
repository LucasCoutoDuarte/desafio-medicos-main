import S from "./field.module.scss";

// Liga rótulo, campo e mensagem de erro para leitores de tela.
export default function Field({
  as: Control = "input",
  label,
  name,
  error,
  required,
  children,
  ...props
}) {
  const errorId = `${name}-erro`;

  return (
    <div className={S.field}>
      <label htmlFor={name}>
        {label}
        {required ? (
          <span aria-hidden="true"> *</span>
        ) : (
          <small> (opcional)</small>
        )}
      </label>
      <Control
        id={name}
        name={name}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...props}
      >
        {children}
      </Control>
      {error && (
        <p id={errorId} className={S.error}>
          {error}
        </p>
      )}
    </div>
  );
}
