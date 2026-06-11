const verificarPar = (n) => n % 2 === 0;

export default function Exercicio04() {
  return <p>{verificarPar(8) ? "Par" : "Ímpar"}</p>;
}