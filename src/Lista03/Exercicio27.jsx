const pessoas = [
  { nome: "Antonio", idade: 25 },
  { nome: "Maria", idade: 22 },
];

export default function Exercicio27() {
  return (
    <div>
      {pessoas.map(({ nome: nomePessoa, idade: idadePessoa }, index) => (
        <p key={index}>
          {nomePessoa} - {idadePessoa}
        </p>
      ))}
    </div>
  );
}