// Cotação de moedas do dia.
const USD = 5.20;
const EUR = 6.10;
const GBP = 7.20;

// Obtendo os elementos do formulário.
const form = document.querySelector("form");
const amount = document.getElementById("amount");
const currency = document.getElementById("currency");
const footer = document.querySelector("main footer");
const description = document.getElementById("description");
const result = document.getElementById("result");

// Manipulando o input amount para receber somente números.
amount.addEventListener("input", () => {
    const hasCaractresRegex = /\D+/g;
    amount.value = amount.value.replace(hasCaractresRegex, "");
});

// Capturando o evento de submit do formulário.
form.onsubmit = (event) => {
    event.preventDefault();

    switch (currency.value) {
        case "USD":
            convertCurrency(amount.value, USD, "US$");
            break;

         case "EUR":
            convertCurrency(amount.value, EUR, "€");
            break;

        case "GBP":
            convertCurrency(amount.value, GBP, "£");
            break;
    }
}


// Função para converter a moeda.
function convertCurrency(amount, price, symbol) {
    try {
        // Exibindo a cotação da moeda selecionada.
        description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`;

        // Calculando o valor total da conversão.
        let total = amount * price;

        // Verifica se o resultado não é um número.
        if (isNaN(total)) {
            return alert("Por favor, digite um valor corretamente para converter.")
        }
        // Formatar o valor total.
        total = formatCurrencyBRL(total).replace("R$", "");

        // Exibir o resultado total.
        result.textContent = `${total} Reais`;
        

        // Aplica a classe que exibe o footer para mostrar o resultado.
       footer.classList.add("show-result")
    } catch (error) {
        // Remove a classe do footer ocultando ele da tela.
        console.log(error);

        footer.classList.remove("show-result");
        alert("Não foi possível converter a moeda. Tente novamente mais tarde.");
    }
}

// Formata a moeda em Real Brasileiro.
function formatCurrencyBRL(value) {
    // Converte para o número para utilizar o toLocaleString para formatar no padrão BRL.
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}