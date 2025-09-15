import AcademiaUtils from "../academiaUtils.js";

describe("Testes da classe AcademiaUtils", () => {
  
  test("ehMaiorDeIdade deve retornar true para maiores de idade", () => {
    expect(AcademiaUtils.ehMaiorDeIdade(20)).toBe(true);
  });

  test("ehMaiorDeIdade deve retornar false para menores de idade", () => {
    expect(AcademiaUtils.ehMaiorDeIdade(16)).toBe(false);
  });

  test("imcSaudavel deve retornar true para IMC dentro do intervalo saudável", () => {
    expect(AcademiaUtils.imcSaudavel(70, 1.75)).toBe(true); // IMC ~22.9
  });

  test("imcSaudavel deve retornar false para IMC fora do intervalo", () => {
    expect(AcademiaUtils.imcSaudavel(95, 1.70)).toBe(false); // IMC ~32.8
  });

  test("podeEntrarNaAcademia deve retornar true se mensalidade estiver paga", () => {
    expect(AcademiaUtils.podeEntrarNaAcademia(true)).toBe(true);
  });

  test("podeEntrarNaAcademia deve retornar false se mensalidade não estiver paga", () => {
    expect(AcademiaUtils.podeEntrarNaAcademia(false)).toBe(false);
  });

  test("atingiuMetaDeTreino deve retornar true se atingir ou superar a meta", () => {
    expect(AcademiaUtils.atingiuMetaDeTreino(15, 12)).toBe(true);
  });

  test("atingiuMetaDeTreino deve retornar false se não atingir a meta", () => {
    expect(AcademiaUtils.atingiuMetaDeTreino(8, 12)).toBe(false);
  });
});
