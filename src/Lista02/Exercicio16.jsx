const numeros = [5, 12, 25, 50, 60, 30];
const filtrados = numeros.filter((n) => n > 10 && n < 50);

export default function Exercicio16() {
  return <p>{filtrados.join(", ")}</p>;
}