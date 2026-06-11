const alunos = [
  { nome: "Antonio", notas: [8, 9, 10] },
  { nome: "Maria", notas: [7, 8, 9] },
];

const resultado = alunos.map(({ nome, notas }) => ({
  nome,
  media: notas.reduce((a, b) => a + b, 0) / notas.length,
}));

export default function Exercicio24() {
  return (
    <div>
      {resultado.map((aluno, index) => (
        <p key={index}>
          {aluno.nome} - Média: {aluno.media}
        </p>
      ))}
    </div>
  );
}