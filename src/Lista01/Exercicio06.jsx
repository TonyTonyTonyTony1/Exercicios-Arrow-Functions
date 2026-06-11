const maioridade = (idade) =>
  idade >= 18 ? "Maior de idade" : "Menor de idade";

export default function Exercicio06() {
  return <p>{maioridade(25)}</p>;
}