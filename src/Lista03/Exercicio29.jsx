const usuarios = [
  { nome: "Antonio", telefone: "11999999999" },
  { nome: "Maria" },
];

export default function Exercicio29() {
  return (
    <div>
      {usuarios.map(({ nome, telefone = "Não informado" }, index) => (
        <p key={index}>
          {nome} - {telefone}
        </p>
      ))}
    </div>
  );
}