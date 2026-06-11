const nomes = ["Antonio", "Admin", "Maria"];
const existeAdmin = nomes.some((nome) => nome === "Admin");

export default function Exercicio18() {
  return <p>{existeAdmin ? "Existe Admin" : "Não existe Admin"}</p>;
}