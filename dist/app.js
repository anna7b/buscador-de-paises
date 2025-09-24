var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const input = document.getElementById("input");
const button = document.getElementById("button");
const result = document.getElementById("result");
const fetchCountry = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const nomePais = input.value;
        const req = yield fetch(`https://restcountries.com/v3.1/name/${nomePais}`);
        const response = yield req.json();
        return response;
    }
    catch (error) {
        console.log("Não encontrado.");
        return [];
    }
});
button.addEventListener("click", () => __awaiter(void 0, void 0, void 0, function* () {
    const data = yield fetchCountry();
    const nome = data[0].name.common;
    const capital = data[0].capital[0];
    const regiao = data[0].region;
    const bandeira = data[0].flags.png;
    result.innerHTML = `
        <h2>${nome}</h2>
        <p>Capital: ${capital}</p>
        <p>Região: ${regiao}</p>
        <img src="${bandeira}" alt="Bandeira de ${nome}">
    `;
}));
export {};
//# sourceMappingURL=app.js.map