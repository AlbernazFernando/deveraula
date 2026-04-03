const precos = {
    gasolina: 6.69,
    etanol: 5.80,
    diesel: 6.20
};

const combustivel = document.getElementById("combustivel");
const litrosInput = document.getElementById("litros");
const resultado = document.getElementById("resultado");
const form = document.getElementById("formCombustivel");

form.addEventListener("submit", (e) => e.preventDefault());

const atualizarValor = () => {
    const tipo = combustivel.value;
    const litros = parseFloat(litrosInput.value);

    if (!tipo) {
        alert("Selecione um tipo de combustível!");
        return;
    }

    if (!litrosInput.value) {
        alert("Informe a quantidade de litros!");
        return;
    }

    if (isNaN(litros)) {
        alert("Digite um número válido!");
        return;
    }

    if (litros < 0) {
        alert("O valor não pode ser negativo!");
        return;
    }

    const preco = precos[tipo];

    calcularAbastecimento(preco, litros);
};

const calcularAbastecimento = (preco, litros) => {
    const total = preco * litros;

    resultado.textContent = total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
};

combustivel.addEventListener("change", atualizarValor);
litrosInput.addEventListener("input", atualizarValor);