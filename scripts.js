
const form = document.querySelector("form");
const amount = document.getElementById("amount");
const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const description = document.getElementById("description");
const result = document.getElementById("result");

// Impede letras no input
amount.addEventListener("input", () => {
    amount.value = amount.value.replace(/\D+/g, "");
});

form.onsubmit = async (event) => {
    event.preventDefault();

    if (!fromCurrency || !toCurrency) {
        return alert("Erro: Verifique se os IDs 'from-currency' e 'to-currency' existem no seu HTML.");
    }

    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (from === to) {
        return alert("Escolha moedas diferentes.");
    }

    await convertCurrency(amount.value, from, to);
}
// Função de conversão de moedas
async function convertCurrency(amountValue, from, to) {
    try {
        let price, descriptionText;
        // Se uma das moedas for BRL, pode buscar direto
        if (from === "BRL" || to === "BRL") {
            const pair = from === "BRL" ? `${to}-BRL` : `${from}-BRL`;
            const response = await fetch(`https://economia.awesomeapi.com.br/last/${pair}`);
            const data = await response.json();
            console.log("Resposta da API:", data);
            const key = pair.replace("-", "");
            if (!data[key]) throw new Error("Par não encontrado");
            const bid = parseFloat(data[key].bid);
            if (from === "BRL") {
                // Real para outra moeda
                price = 1 / bid;
                descriptionText = `1 BRL = ${(1 / bid).toFixed(4)} ${to}`;
            } else {
                // Outra moeda para Real
                price = bid;
                descriptionText = `1 ${from} = ${bid.toFixed(4)} BRL`;
            }
        } else {
            // Conversão entre moedas estrangeiras: USD → EUR, etc.
            // Buscar ambas em relação ao BRL
            const pairs = [`${from}-BRL`, `${to}-BRL`];
            const response = await fetch(`https://economia.awesomeapi.com.br/last/${pairs.join(",")}`);
            const data = await response.json();
            const fromKey = `${from}BRL`;
            const toKey = `${to}BRL`;
            if (!data[fromKey] || !data[toKey]) throw new Error("Par não encontrado");
            const fromBid = parseFloat(data[fromKey].bid);
            const toBid = parseFloat(data[toKey].bid);
            // Valor em BRL → valor na moeda de destino
            price = fromBid / toBid;
            descriptionText = `1 ${from} = ${(price).toFixed(4)} ${to}`;
        }

        const total = amountValue * price;
            // Arredondar para duas casas decimais
            const totalDuasCasas = Number(total).toFixed(2);
            let valorFormatado;
            try {
                valorFormatado = Number(totalDuasCasas).toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: to
                });
            } catch (e) {
                valorFormatado = totalDuasCasas;
            }
            result.textContent = valorFormatado;
            // Remover o alert, pois agora o resultado aparece corretamente abaixo do botão
            // Ajustar cotação do dia para duas casas decimais
            if (from === "BRL" || to === "BRL") {
                // Se for BRL, pegar o bid usado
                const cotacao = (from === "BRL") ? (1 / price) : price;
                description.textContent = `1 ${from === "BRL" ? "BRL" : from} = ${cotacao.toFixed(2)} ${to === "BRL" ? "BRL" : to}`;
            } else {
                // Entre moedas estrangeiras
                description.textContent = `1 ${from} = ${price.toFixed(2)} ${to}`;
            }
            console.log("Total calculado:", total, "price:", price);
        } catch (error) {
            console.error("Erro na API:", error);
            alert("Conversão indisponível. Tente outro par de moedas.");
        }
}

// Certifique-se de manter esta função no final do arquivo:
function formatCurrencyBRL(value) {
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}