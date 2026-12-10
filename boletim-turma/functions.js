function estaAprovado(aluno) {
  return aluno.nota >= 6 && aluno.faltas <= 5;
}

function calcularMediaDaTurma(alunos) {
  let soma = 0;
  for (let i = 0; i < alunos.length; i++) {
    soma = soma + alunos[i].nota;
  }
  return soma / alunos.length;
}

function contarAprovados(alunos) {
  let aprovados = 0;
  for (let i = 0; i < alunos.length; i++) {
    if (estaAprovado(alunos[i])) {
      aprovados++;
    }
  }
  return aprovados;
}

function melhorAluno(alunos) {
  let melhor = alunos[0];
  for (let i = 1; i < alunos.length; i++) {
    if (alunos[i].nota > melhor.nota) {
      melhor = alunos[i];
    }
  }
  return melhor;
}
