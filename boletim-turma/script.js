const alunos = [
  { nome: "Ana", nota: 8, faltas: 2 },
  { nome: "Bruno", nota: 5, faltas: 6 },
  { nome: "Carla", nota: 9, faltas: 0 },
  { nome: "Diego", nota: 6, faltas: 1 },
  { nome: "Elisa", nota: 7, faltas: 9 },
  { nome: "Felipe", nota: 4, faltas: 3 },
];

function gerarBoletim() {
  const total = alunos.length;
  const media = calcularMediaDaTurma(alunos);
  const aprovados = contarAprovados(alunos);
  const reprovados = total - aprovados;
  const melhor = melhorAluno(alunos);

  alert(
    "Boletim da turma\n" +
    "Total de alunos: " + total + "\n" +
    "Média da turma: " + media + "\n" +
    "Aprovados: " + aprovados + "\n" +
    "Reprovados: " + reprovados + "\n" +
    "Melhor aluno: " + melhor.nome + " (nota " + melhor.nota + ")"
  );
}
