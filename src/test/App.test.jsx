import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "../App";

const ENDPOINT = "https://api.exemplo.com/voluntarios";

function renderAt(path) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
  return userEvent.setup();
}

async function fillForm(user) {
  await user.type(screen.getByLabelText(/nome completo/i), "Ana Souza");
  await user.type(screen.getByLabelText(/e-mail/i), "ana@exemplo.com");
  await user.type(screen.getByLabelText(/telefone/i), "11930000000");
  await user.selectOptions(screen.getByLabelText(/área de atuação/i), "Medicina");
}

const submit = (user) =>
  user.click(screen.getByRole("button", { name: /enviar inscrição/i }));

describe("navegação", () => {
  it("vai da home ao formulário pelo menu e volta", async () => {
    const user = renderAt("/");
    const menu = within(screen.getByRole("navigation"));

    await user.click(menu.getByRole("link", { name: "Seja Voluntário" }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Seja Voluntário");

    await user.click(menu.getByRole("link", { name: "Home" }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Saúde e cuidado");
  });

  it("rola até a seção Como Ajudar a partir de outra página", async () => {
    const user = renderAt("/voluntario");
    const menu = within(screen.getByRole("navigation"));

    await user.click(menu.getByRole("link", { name: "Como Ajudar" }));

    const section = document.getElementById("como-ajudar");
    expect(Element.prototype.scrollIntoView.mock.contexts).toContain(section);
  });

  it("mostra a página 404 em endereços desconhecidos", () => {
    renderAt("/nao-existe");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Página não encontrada");
  });

  it("abre o menu, fecha com Esc e informa o estado", async () => {
    const user = renderAt("/");

    await user.click(screen.getByRole("button", { name: "Abrir menu" }));
    expect(screen.getByRole("button", { name: "Fechar menu" })).toHaveAttribute("aria-expanded", "true");

    await user.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: "Abrir menu" })).toHaveAttribute("aria-expanded", "false");
  });
});

describe("formulário de voluntários", () => {
  let fetchMock;

  beforeEach(() => {
    fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("VITE_FORM_ENDPOINT", ENDPOINT);
  });

  it("aponta os erros e foca o primeiro campo inválido", async () => {
    const user = renderAt("/voluntario");
    await submit(user);

    expect(screen.getByLabelText(/nome completo/i)).toHaveFocus();
    expect(screen.getByLabelText(/e-mail/i)).toHaveAccessibleDescription(/e-mail válido/i);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("envia os dados e confirma", async () => {
    const user = renderAt("/voluntario");
    await fillForm(user);
    await submit(user);

    expect(await screen.findByRole("heading", { name: "Inscrição enviada!" })).toHaveFocus();
    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toBe(ENDPOINT);
    expect(JSON.parse(options.body)).toMatchObject({
      nome: "Ana Souza",
      telefone: "(11) 93000-0000",
      profissao: "Medicina",
    });
  });

  it("mantém os dados preenchidos quando o envio falha", async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 500 });
    const user = renderAt("/voluntario");
    await fillForm(user);
    await submit(user);

    expect(await screen.findByRole("alert")).toHaveTextContent(/não foi possível enviar/i);
    expect(screen.getByLabelText(/nome completo/i)).toHaveValue("Ana Souza");
  });

  it("não envia nada no modo demonstração e avisa a pessoa", async () => {
    vi.stubEnv("VITE_FORM_ENDPOINT", "");
    const user = renderAt("/voluntario");
    expect(screen.getByText(/modo demonstração/i)).toBeInTheDocument();
    await fillForm(user);
    await submit(user);

    expect(await screen.findByText(/nenhum dado foi enviado/i)).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
