const criarProduto = (nome, categoria) => ({
  nome,
  categoria,
});

export default function Exercicio20() {
  const produto = criarProduto("Notebook", "Eletrônicos");

  return (
    <div>
      <p>Nome: {produto.nome}</p>
      <p>Categoria: {produto.categoria}</p>
    </div>
  );
}