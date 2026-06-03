function calcularEconomia() {
    // Pega o valor digitado pelo usuário
    const hectares = document.getElementById('hectares').value;
    const resultado = document.getElementById('resultado');

    // Verifica se o usuário digitou um número maior que zero
    if (hectares > 0) {
        // Cálculo ilustrativo: economia de aproximadamente 1.500 litros por hectare/dia
        const economiaDiaria = hectares * 1500;
        
        // Exibe o resultado na tela
        resultado.innerHTML = `💧 <strong>Excelente!</strong> Utilizando sistemas eficientes como o gotejamento em ${hectares} hectares, uma fazenda pode economizar cerca de <strong>${economiaDiaria.toLocaleString('pt-BR')} litros de água por dia</strong>!`;
        resultado.style.color = "#0066cc";
    } else {
        // Mensagem de erro caso o campo esteja vazio
        resultado.innerText = "Por favor, insira um número válido de hectares.";
        resultado.style.color = "#d9534f"; // Vermelho
    }
}