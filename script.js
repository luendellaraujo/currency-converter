// Pega o elemento do formulário pelo seu ID no HTML
const form = document.getElementById('converterForm')

// Pega o campo de input onde o usuário digita o valor
const amount = document.getElementById('amount')

// Seleciona o select de moeda de origem 
const fromCurrency = document.getElementById('fromCurrency')

// Seleciona o input de valor convertido (resultado) 
const convertedAmount = document.getElementById('convertedAmount')

// Seleciona o select de moeda de destino 
const toCurrency = document.getElementById('toCurrency')

// Pega o elemento que mostra a animação de "carregando" 
const loading = document.querySelector('.loading')

// Pega a div onde o resultado final será exibido
const result = document.querySelector('.result')

// Pega a div que mostrará mensagens de erro 
const error = document.querySelector('.error')

// Guarda o endereço base da API de taxas de câmbio em uma variável 
const API_URL = "https://api.exchangerate-api.com/v4/latest/"


// Função assíncrona para conversão de moedas 
// 'async' diz que esta função vai realizar tarefas que podem demorar (como chamar uma API)
async function convertMoney() {
    // Mostra o loading enquanto faz a conversão 
    loading.style.display = "block"

    // Esconde mensagens de erro e resultado anteriores 
    error.style.display = "none"
    result.style.display = "none"

    // Bloco try-catch para tratar erros na requisição 
    // 'try' tenta executar o código abaixo. Se algo der errado, ele pula para o 'catch'
    try {
        // Faz requisição para a API com a moeda de origem 
        const response = await fetch(API_URL + fromCurrency.value) // 'await' pausa a função aqui até que o 'fetch' termine de buscar os dados da API

        // Converte a resposta para JSON 
        const data = await response.json() // 'await' pausa de novo para converter a resposta da API (que é texto) para um objeto JavaScript (JSON)

        // Pega a taxa de conversão para a moeda de destino 
        const rate = data.rates[toCurrency.value]

        // Calcula o valor convertido multiplicando a quantia pela taxa
        const convertedValue = (amount.value * rate).toFixed(2) // '.toFixed(2)' limita o resultado a duas casas decimais

        // Coloca o valor já convertido no campo de input de resultado na tela
        convertedAmount.value = convertedValue

        // Torna a div de resultado visível
        result.style.display = "block"

        // Preenche o HTML do resultado com os valores 
        result.innerHTML = `
   <div style="font-size: 1.4rem;">
    ${amount.value} ${fromCurrency.value} = ${convertedAmount.value} ${toCurrency.value}
   </div>

   <div style="font-size: 0.9rem; opacity: 0.8; margin-top: 10px;">
    Taxa: 1 ${fromCurrency.value} = ${rate} ${toCurrency.value}
   </div>
   `

   // 'catch' captura qualquer erro que tenha acontecido dentro do bloco 'try'
   /* 
       Bloco 'catch': é executado se qualquer erro ocorrer no 'try'.
       O 'catch' precisa receber um parâmetro (que aqui chamamos de 'err'). 
       Esse parâmetro contém o objeto com os detalhes do erro que aconteceu.
       Poderíamos chamá-lo de 'error', mas como já temos uma variável com o nome 'error' 
       (a nossa div de erro), usamos 'err' para evitar um conflito de nomes.
    */
    } catch (err) {
        // Mostra a div de erro para o usuário
        error.style.display = "block"

        // Insere uma mensagem de erro dentro da div de erro
        error.innerHTML = "Falha ao converter moeda! Tente novamente"
    }

    // Esconde a animação de "carregando" quando tudo termina (seja com sucesso ou erro)
    loading.style.display = "none"
}

// Adiciona um "ouvinte de eventos" ao formulário, que fica esperando o evento 'submit' (envio) 
form.addEventListener("submit", (event) => {
    // Impede o comportamento padrão do formulário, que seria recarregar 
    event.preventDefault()

    // Chama a função de conversão quando o form é enviado 
    convertMoney()
})