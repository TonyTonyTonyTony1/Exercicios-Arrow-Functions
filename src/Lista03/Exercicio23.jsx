const usuario = {
  nome: "Antonio",
  idade: 25,
};

const chave = "nome";
const { [chave]: valor } = usuario;

export default function Exercicio23() {
  return <p>{valor}</p>;
}