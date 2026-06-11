const links = [
  { texto: "Google", url: "https://google.com" },
  { texto: "GitHub", url: "https://github.com" },
];

const resultado = links.map(
  (link) => `<a href="${link.url}">${link.texto}</a>`
);

export default function Exercicio21() {
  return (
    <div>
      {resultado.map((item, index) => (
        <p key={index}>{item}</p>
      ))}
    </div>
  );
}