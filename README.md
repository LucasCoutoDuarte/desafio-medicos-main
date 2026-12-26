# 🩺🦷 Médicos & Dentistas Solidários

[![CI](https://github.com/LucasCoutoDuarte/desafio-medicos-main/actions/workflows/ci.yml/badge.svg)](https://github.com/LucasCoutoDuarte/desafio-medicos-main/actions/workflows/ci.yml)

Portal que aproxima médicos e dentistas voluntários de quem precisa de atendimento gratuito. Nasceu no Desafio de Rotas da Vai na Web e evoluiu para um projeto de portfólio.

**[Ver o site no ar](https://desafio-medicos-main.vercel.app)** · [Protótipo no Figma](https://www.figma.com/design/3xVb8soN2e6NHfrNM3kd5J/Desafio-Rotas?node-id=1-2)

![Página inicial no computador](docs/home.png)

<p>
  <img src="docs/home-celular.png" alt="Página inicial no celular" width="260" />
  <img src="docs/formulario-celular.png" alt="Validação do formulário no celular" width="260" />
</p>

> A organização, os contatos e os números exibidos no site são fictícios.

## O que o projeto faz

- **Rotas no cliente** com React Router, página 404 e links diretos que funcionam em produção.
- **Formulário de inscrição** com máscara de telefone, validação por campo e estados de envio, sucesso e erro.
- **Acessibilidade**: navegação por teclado, foco levado ao primeiro erro, rótulos e mensagens ligados aos campos e link para pular ao conteúdo.
- **Layout responsivo** a partir de 320 px, feito só com Flexbox, sem CSS Grid nem framework visual (regra do desafio).
- **Imagem principal em WebP**: 25 KB, contra 587 KB do PNG original, que fica como alternativa.

## Tecnologias

React 19, React Router 7, Vite 7, SCSS Modules, Vitest, Testing Library, ESLint e GitHub Actions.

## Rotas

| Rota | Página |
| --- | --- |
| `/` | Apresentação, missão, impacto e como ajudar |
| `/voluntario` | Inscrição de voluntários |
| `*` | Página não encontrada |

## Como rodar

Requer Node.js 22.22.2 ou mais recente.

```bash
npm install
npm run dev
```

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm test` | Testes automatizados |
| `npm run lint` | Análise do código |
| `npm run build` | Versão de produção em `dist` |

### Receber as inscrições

Sem configuração, o formulário roda em modo demonstração: valida os dados, mas não envia nada. Para receber inscrições, copie `.env.example` para `.env.local` e preencha `VITE_FORM_ENDPOINT` com um endereço que aceite `POST` em JSON.

## Estrutura

```text
src/
├── components/   cabeçalho, rodapé e campo de formulário
├── hooks/        rolagem ao trocar de rota
├── pages/        uma pasta por página
├── services/     envio das inscrições
├── styles/       cores, medidas e breakpoints
├── test/         testes
└── utils/        validação e máscara do formulário
```

## Autor

**Lucas Couto Duarte** · [LinkedIn](https://www.linkedin.com/in/lucascoutodev/) · [GitHub](https://github.com/LucasCoutoDuarte)
