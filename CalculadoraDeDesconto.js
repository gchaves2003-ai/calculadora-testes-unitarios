class CalculadoraDeDesconto {
  calcular(valor, eVisp = false) {
    // Regra: Valor nunca pode ser negativo [cite: 28]
    if (valor < 0) {
      throw new Error("O valor não pode ser negativo");
    }

    let percentualDesconto = 0;

    // Regras de faixa de valor [cite: 21, 23, 25]
    if (valor >= 100 && valor <= 500) {
      percentualDesconto = 0.10; // 10%
    } else if (valor > 500) {
      percentualDesconto = 0.20; // 20%
    }

    // Regra: Cliente VIP ganha +5% adicional 
    if (eVisp) {
      percentualDesconto += 0.05;
    }

    const valorDesconto = valor * percentualDesconto;
    return valor - valorDesconto;
  }
}

module.exports = CalculadoraDeDesconto;