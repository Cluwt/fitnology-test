/**
 * Checa se o aluno fez treinos suficientes no mês.
 * Por exemplo: se a meta for 12 treinos, verifica se ele fez pelo menos isso.
 * @param {number} treinosRealizados - Quantidade de treinos que o aluno fez
 * @param {number} meta - Quantidade mínima de treinos que ele deveria fazer
 * @returns {boolean} Retorna true se o aluno atingiu ou passou da meta, senão false
 */
export function atingiuMetaDeTreino(treinosRealizados, meta) {
  // Verifica se os treinos realizados são maiores ou iguais à meta
  return treinosRealizados >= meta;
}
