const produtos = [
  { nome: "Mouse", preco: 50, quantidade: 2 },
  { nome: "Teclado", preco: 100, quantidade: 1 },
];

const estoque = produtos.map((produto) => ({
  ...produto,
  totalItem: produto.preco * produto.quantidade,
}));

export default function Exercicio26() {
  return (
    <div>
      {estoque.map((item, index) => (
        <p key={index}>
          {item.nome} - Total: {item.totalItem}
        </p>
      ))}
    </div>
  );
}