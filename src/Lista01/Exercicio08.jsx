const apresentar = (nome, idade) =>
  `Olá, meu nome é ${nome} e tenho ${idade} anos`;

export default function Exercicio08() {
  return <p>{apresentar("Antonio", 25)}</p>;
}