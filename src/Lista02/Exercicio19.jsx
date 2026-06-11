const numeros = [5, 10, 15, 20];
const todosPositivos = numeros.every((n) => n > 0);

export default function Exercicio19() {
  return <p>{todosPositivos ? "Todos positivos" : "Há negativos"}</p>;
}