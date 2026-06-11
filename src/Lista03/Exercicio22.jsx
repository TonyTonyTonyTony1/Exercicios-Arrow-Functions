const ids = [1, 2, 3];
const nomes = ["Antonio", "Maria", "João"];

const usuarios = ids.map((id, index) => ({
  id,
  nome: nomes[index],
}));

export default function Exercicio22() {
  return (
    <div>
      {usuarios.map((u) => (
        <p key={u.id}>
          {u.id} - {u.nome}
        </p>
      ))}
    </div>
  );
}