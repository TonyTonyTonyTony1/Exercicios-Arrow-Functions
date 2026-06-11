class Usuario {
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
  }
}

class Relatorio {
  gerar(usuarios) {
    return usuarios.map(({ nome, idade }) => `${nome} - ${idade} anos`);
  }
}

export default function Exercicio30() {
  const usuarios = [
    new Usuario("Antonio", 25),
    new Usuario("Maria", 22),
  ];

  const relatorio = new Relatorio();
  const resultado = relatorio.gerar(usuarios);

  return (
    <div>
      {resultado.map((item, index) => (
        <p key={index}>{item}</p>
      ))}
    </div>
  );
}