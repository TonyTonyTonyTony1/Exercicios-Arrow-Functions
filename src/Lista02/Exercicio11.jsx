const numeros = [-5, 10, -2, 15, -1, 3];
const positivos = numeros.filter((n) => n > 0);

export default function Exercicio11() {
  return <p>{positivos.join(", ")}</p>;
}