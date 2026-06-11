const matriz = [
  [1, 2],
  [3, 4],
];

const primeiraColuna = matriz.map((linha) => linha[0]);

export default function Exercicio28() {
  return <p>{primeiraColuna.join(", ")}</p>;
}