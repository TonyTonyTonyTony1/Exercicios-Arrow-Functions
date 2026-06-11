const nomes = ["Antonio", "Joao", "Maria"];
const maiusculos = nomes.map((nome) => nome.toUpperCase());

export default function Exercicio12() {
  return <p>{maiusculos.join(", ")}</p>;
}