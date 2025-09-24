const input = document.getElementById("input") as HTMLInputElement;
const button = document.getElementById("button");
const result = document.getElementById("result");

const fetchCountry = async () => {
  try {
    const nomePais = input!.value;
    const req = await fetch(`https://restcountries.com/v3.1/name/${nomePais}`);
    const response = await req.json();
    return response;
  } catch (error) {
    console.log("Não encontrado.");
    return [];
  }
};
button!.addEventListener("click", async () => {
  const data = await fetchCountry();
  const nome = data[0].name.common;
  const capital = data[0].capital[0];
  const regiao = data[0].region;
  const bandeira = data[0].flags.png;

  result!.innerHTML = `
        <h2>${nome}</h2>
        <p>Capital: ${capital}</p>
        <p>Região: ${regiao}</p>
        <img src="${bandeira}" alt="Bandeira de ${nome}">
    `;
});
