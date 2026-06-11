const converterMoeda = (dolar) => dolar * 5;

export default function Exercicio07() {
  return <p>R$ {converterMoeda(10)}</p>;
}