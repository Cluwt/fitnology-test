/**
 * Verifica se o aluno tem IMC saudável.
 * Fórmula: IMC = peso / (altura * altura)
 * Considera saudável entre 18.5 e 24.9.
 * @param {number} peso - Peso em kg
 * @param {number} altura - Altura em metros
 * @returns {boolean} true se IMC estiver no intervalo saudável
 */
export function imcSaudavel(peso, altura) {
  const imc = peso / (altura * altura);
  return imc >= 18.5 && imc <= 24.9;
}
