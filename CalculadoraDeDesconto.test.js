const CalculadoraDeDesconto = require('./CalculadoraDeDesconto');

describe('Testes da Calculadora de Desconto', () => {
  const calc = new CalculadoraDeDesconto();

  test('Teste 1: Sem desconto para valor abaixo de 100', () => {
    expect(calc.calcular(50)).toBe(50); // [cite: 30, 31, 32]
  });

  test('Teste 2: Desconto de 10% para valor entre 100 e 500', () => {
    expect(calc.calcular(200)).toBe(180); // [cite: 33, 34, 35]
  });

  test('Teste 3: Desconto de 20% para valor acima de 500', () => {
    expect(calc.calcular(600)).toBe(480); // [cite: 36, 37, 38]
  });

  test('Teste 4: Cliente VIP (10% + 5% sobre 200)', () => {
    expect(calc.calcular(200, true)).toBe(170); // [cite: 39, 40, 41]
  });

  test('Teste 5: Lançar erro para valor negativo', () => {
    expect(() => calc.calcular(-100)).toThrow("O valor não pode ser negativo"); // [cite: 42, 43, 44, 45]
  });
});