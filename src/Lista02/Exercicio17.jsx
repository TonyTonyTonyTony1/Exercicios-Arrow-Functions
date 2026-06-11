const somarCarrinho = (precos) =>
  precos.reduce((total, preco) => total + preco, 0);

export default function Exercicio17() {
  return <p>Total: {somarCarrinho([10, 20, 30])}</p>;
}