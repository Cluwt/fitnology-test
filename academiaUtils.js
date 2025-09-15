// Importando funções individuais
import { ehMaiorDeIdade } from "./functions/ehMaiorDeIdade.js";
import { imcSaudavel } from "./functions/imcSaudavel.js";
import { podeEntrarNaAcademia } from "./functions/podeEntrarNaAcademia.js";
import { atingiuMetaDeTreino } from "./functions/atingiuMetaDeTreino.js";

/**
 * Classe utilitária que centraliza os métodos da academia.
 * Cada método chama uma função separada da pasta functions.
 */
export default class AcademiaUtils {
  static ehMaiorDeIdade(idade) {
    return ehMaiorDeIdade(idade);
  }

  static imcSaudavel(peso, altura) {
    return imcSaudavel(peso, altura);
  }

  static podeEntrarNaAcademia(mensalidadePaga) {
    return podeEntrarNaAcademia(mensalidadePaga);
  }

  static atingiuMetaDeTreino(treinosRealizados, meta) {
    return atingiuMetaDeTreino(treinosRealizados, meta);
  }
}
