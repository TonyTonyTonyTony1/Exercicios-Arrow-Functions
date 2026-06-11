const precos = [100, 200, 300];
const novosPrecos = precos.map((preco) => preco * 1.15);

export default function Exercicio14() {
  return <p>{novosPrecos.join(", ")}</p>;
}