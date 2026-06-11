const palavras = ["React", "JavaScript", "HTML"];
const tamanhos = palavras.map((palavra) => palavra.length);

export default function Exercicio15() {
  return <p>{tamanhos.join(", ")}</p>;
}