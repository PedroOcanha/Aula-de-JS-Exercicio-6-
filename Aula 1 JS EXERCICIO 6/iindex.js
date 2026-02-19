let nome = prompt("Qual o seu nome?");

let salario_atual = Number(prompt("Qual o seu salario atual?"));
let valor_bonus = Number(prompt("Qual o valor de bonus?"));

let salario_novo = salario_atual + valor_bonus;

console.log("Processando dados de " + nome + "...");

alert("Parabéns " + nome + "! Com o bônus de R$" + valor_bonus + " seu novo salário é R$" + salario_novo);
