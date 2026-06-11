const configuracao = {
  tema: "escuro",
  idioma: "pt-BR",
  versao: "1.0",
  usuario: "Antonio",
};

const { versao, ...resto } = configuracao;

export default function Exercicio25() {
  return <pre>{JSON.stringify(resto, null, 2)}</pre>;
}