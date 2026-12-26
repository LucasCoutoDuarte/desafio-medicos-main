export const PROFISSOES = ["Medicina", "Odontologia"];

export const EMPTY_FORM = {
  nome: "",
  email: "",
  telefone: "",
  profissao: "",
  mensagem: "",
};

const onlyDigits = (value) => value.replace(/\D/g, "");

// Formata enquanto a pessoa digita: (11) 3000-0000 ou (11) 93000-0000.
export function formatPhone(value) {
  const digits = onlyDigits(value).slice(0, 11);
  if (digits.length <= 2) return digits;

  const area = digits.slice(0, 2);
  const number = digits.slice(2);
  if (number.length <= 4) return `(${area}) ${number}`;

  const split = number.length === 9 ? 5 : 4;
  return `(${area}) ${number.slice(0, split)}-${number.slice(split)}`;
}

// Devolve só os campos com problema; um objeto vazio significa formulário válido.
export function validateVolunteer({ nome, email, telefone, profissao }) {
  const errors = {};

  if (nome.trim().length < 3) {
    errors.nome = "Informe seu nome completo.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = "Informe um e-mail válido, como nome@exemplo.com.";
  }
  if (![10, 11].includes(onlyDigits(telefone).length)) {
    errors.telefone = "Informe o telefone com DDD.";
  }
  if (!PROFISSOES.includes(profissao)) {
    errors.profissao = "Selecione sua área de atuação.";
  }

  return errors;
}
