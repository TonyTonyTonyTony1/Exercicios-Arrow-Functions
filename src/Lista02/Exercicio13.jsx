const usuarios = [
  { id: 1, nome: "Joao" },
  { id: 2, nome: "Maria" },
  { id: 3, nome: "Antonio" },
];

const usuario = usuarios.find((u) => u.id === 3);

export default function Exercicio13() {
  return <p>{usuario.nome}</p>;
}