import { describe, expect, it } from "vitest";
import { formatPhone, validateVolunteer } from "../utils/volunteerForm";

const valid = {
  nome: "Ana Souza",
  email: "ana@exemplo.com",
  telefone: "(11) 93000-0000",
  profissao: "Medicina",
};

describe("formatPhone", () => {
  it.each([
    ["", ""],
    ["11", "11"],
    ["113000", "(11) 3000"],
    ["1130000000", "(11) 3000-0000"],
    ["11930000000", "(11) 93000-0000"],
    ["11930000000999", "(11) 93000-0000"],
    ["(11) 9a", "(11) 9"],
  ])("formata %j como %j", (input, expected) => {
    expect(formatPhone(input)).toBe(expected);
  });
});

describe("validateVolunteer", () => {
  it("aceita dados válidos", () => {
    expect(validateVolunteer(valid)).toEqual({});
  });

  it.each([
    ["nome", "   "],
    ["email", "ana@exemplo"],
    ["telefone", "3000-0000"],
    ["profissao", ""],
  ])("recusa %s inválido", (field, value) => {
    expect(Object.keys(validateVolunteer({ ...valid, [field]: value }))).toEqual([field]);
  });
});
