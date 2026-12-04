# Semana 03 · JavaScript 1: variáveis, condições e laços

> **Mês 1 · Fundamentos que a IA não substitui** · Dias 11–15 da trilha

**Por que importa:** JavaScript e TypeScript dominam as vagas júnior no Brasil. Lógica sólida aqui é o que te salva no teste técnico.

[← Voltar ao mês](../README.md) · [Roadmap completo](../../ROADMAP.md)

---

## Aulas

### Dia 11 · Variáveis e tipos

Variáveis guardam valores. let pode mudar, const não pode ser reatribuída. Os tipos básicos são string, number, boolean, null, undefined e object.

> 💡 **Analogia:** Variável é um pote com etiqueta: a etiqueta é o nome, o que está dentro é o valor.

**Aula:** [buscar vídeo no YouTube](https://www.youtube.com/results?search_query=javascript%20vari%C3%A1veis%20e%20tipos%20de%20dados)

**Exercícios**

- [x] Declare nome, idade e ehEstudante e imprima com template string.
- [x] Converta '42' em número e some 8.
- [x] Use typeof em 6 valores diferentes e anote os resultados.
- [x] Troque o valor de duas variáveis entre si.
- [x] Calcule o preço final de um produto com 15% de desconto.
- [x] Explique num comentário a diferença entre null e undefined.

**Desafio:** Crie um cartão de visita no console usando só uma template string de várias linhas.

### Dia 12 · Operadores e condicionais

Operadores calculam e comparam. if/else e switch escolhem caminhos diferentes conforme as condições.

> 💡 **Analogia:** É o GPS: se a rua estiver fechada, vire à direita; senão, siga reto.

**Aula:** [buscar vídeo no YouTube](https://www.youtube.com/results?search_query=javascript%20if%20else%20switch%20operadores%20l%C3%B3gicos)

**Exercícios**

- [x] Diga se um número é par ou ímpar.
- [x] Encontre o maior entre 3 números.
- [x] Classifique uma nota em A, B, C ou D.
- [x] Diga se um ano é bissexto.
- [x] Aplique desconto progressivo conforme o valor da compra.
- [x] Use switch para dizer se um dia é útil ou fim de semana.

**Desafio:** Explique == vs === com 3 exemplos que dão resultados diferentes.

### Dia 13 · Laços de repetição

for, while e for...of repetem ações até uma condição parar. break interrompe e continue pula para a próxima volta.

> 💡 **Analogia:** É a máquina de lavar: repete o ciclo até a roupa ficar limpa ou o tempo acabar.

**Aula:** [buscar vídeo no YouTube](https://www.youtube.com/results?search_query=javascript%20for%20while%20loops%20exerc%C3%ADcios)

**Exercícios**

- [x] Imprima de 1 a 100.
- [x] Mostre a tabuada de um número.
- [x] Some todos os pares até 1000.
- [x] Resolva o FizzBuzz.
- [x] Conte as vogais de uma frase.
- [x] Diga se um número é primo.

**Desafio:** Desenhe uma pirâmide de asteriscos com altura n no console.

### Dia 14 · Lógica e depuração

Programar é quebrar um problema grande em passos pequenos. Depurar é descobrir onde o programa faz algo diferente do que você imagina.

> 💡 **Analogia:** Depurar é trabalho de detetive: você junta pistas até achar o culpado, sem chutar.

**Aula:** [buscar vídeo no YouTube](https://www.youtube.com/results?search_query=como%20debugar%20javascript%20devtools%20breakpoint)

**Exercícios**

- [x] Escreva pseudocódigo antes de resolver 2 problemas.
- [x] Coloque um breakpoint num laço no DevTools e acompanhe as variáveis.
- [x] Peça à IA um código com 3 bugs escondidos e encontre sem ajuda.
- [x] Inverta uma string sem usar reverse().
- [x] Diga se uma palavra é palíndromo.
- [x] Conte quantas vezes uma letra aparece numa frase.

**Desafio:** Resolva 3 problemas iniciantes no Beecrowd ou Exercism em JavaScript.

---

## Dia 15 · Projeto: Simulador de parcelamento

**Problema:** Pequenos negócios fazem orçamento à mão e erram nos juros. Crie um script Node que recebe valor, entrada, taxa e parcelas e mostra a tabela completa.

**Requisitos**

- [ ] Cálculo com juros compostos
- [ ] Tabela formatada em reais (toLocaleString pt-BR)
- [ ] Mensagens claras para entradas inválidas
- [ ] Total pago e total de juros no final
- [ ] Código organizado em blocos com nomes claros

**Critérios de pronto**

- [ ] Roda com node orcamento.js
- [ ] 5 casos testados à mão e anotados no README
- [ ] Nenhuma variável com nome de uma letra só

**Entrega:** _link do repositório ou deploy_

---

## Diário da semana

> Ao fim de cada dia, explique o conceito com suas palavras, como se fosse para alguém que não é dev.

### Dia 11

- **O que aprendi:** `const` por padrão e `let` só quando o valor muda; template string com crases e `${}`; `"42" + 8` dá `"428"` porque o `+` junta quando um lado é texto (por isso `Number()`); `typeof null` dá `object` (bug antigo do JS); trocar duas variáveis com uma variável temporária; `.toFixed(2)` para valores em dinheiro; `undefined` = ainda não tem valor, `null` = vazio de propósito.
- **O que travou:** trocar as variáveis sem escrever os números na mão (precisei do "terceiro copo") e a conta do desconto (multipliquei o 0.15 por 100 em vez de multiplicar pelo preço).
- **Commits / links:** [exercícios do dia 11](./exercicios/dia-11/) · [PR #11](https://github.com/mardoqueugmartins/fullstack-journey/pull/11)

### Dia 12

- **O que aprendi:** `%` dá o resto da divisão (par/ímpar, bissexto); `===` compara valor e tipo, `=` só guarda; `&&`, `||` e parênteses para juntar condições; cadeia de `if/else if/else` começando pela faixa mais alta; `switch` com cases empilhados, `break` e `default` (sem `break` acontece o fall-through); `.toLowerCase()` antes de comparar texto; `==` converte tipos e `===` não, por isso uso sempre `===`.
- **O que travou:** empate no "maior de 3" (precisei de `>=`); `NaN` no desconto progressivo por calcular antes do `if` definir o percentual (o código roda de cima para baixo); e o `switch` sem `console.log`, que não imprimia nada.
- **Commits / links:** [exercícios do dia 12](./exercicios/dia-12/) · [calcular desconto](./exercicios/condicionais-calcular-desconto.js) · [validar saída](./exercicios/condicionais-validar-saida.js) · [PR #12](https://github.com/mardoqueugmartins/fullstack-journey/pull/12)

### Dia 13

- **O que aprendi:** `for` com início, condição e passo; acumulador (`let soma = 0` + `soma += i`) para somar dentro do laço; andar de 2 em 2 com `i += 2`; `for...of` para percorrer um texto letra por letra; `.includes()` para checar se a letra é vogal; bandeira (`ehPrimo = true`) + `break` para parar quando acha a resposta; `.repeat()` para montar a pirâmide; FizzBuzz com a ordem certa das condições.
- **O que travou:** imprimir em vez de somar (o cofrinho ficou vazio); comparar a frase inteira em vez da letra no contador de vogais; `i % numero` invertido no primo; e na pirâmide, usar `altura` no lugar de `espacos`.
- **Commits / links:** [exercícios do dia 13](./exercicios/dia-13/) · [PR #13](https://github.com/mardoqueugmartins/fullstack-journey/pull/13)

### Dia 14

- **O que aprendi:** escrever pseudocódigo em português antes do código; depurar como detetive, com `console.log` temporário e breakpoint no DevTools (Sources, Scope, Resume) para ver as variáveis a cada volta; `.length` e `palavra[i]` (a posição começa em 0, então a última é `length - 1`); `for` de trás para frente com `i--`; reaproveitar o inverter dentro do palíndromo; `.toLowerCase()` antes de comparar; no Beecrowd, ler a entrada com `readFileSync("/dev/stdin")` + `split("\n")`, converter com `Number()` e testar no terminal com `printf ... | node`.
- **O que travou:** no inverter, comecei com `" "` (com espaço), somei a posição `i` em vez da letra `palavra[i]` e deixei o início fixo em 3; no palíndromo, deixei em minúsculas só a palavra invertida; no contador, a variável do laço não podia se chamar `letra`; e entender como o Beecrowd "dita" os números para o programa.
- **Commits / links:** [exercícios do dia 14](./exercicios/dia-14/) · Beecrowd (Accepted): [1001](./exercicios/desafio-1001.js) · [1002](./exercicios/desafio-1002.js) · [1003](./exercicios/desafio-1003.js) · [PR #14](https://github.com/mardoqueugmartins/fullstack-journey/pull/14)

### Dia 15

- **O que aprendi:**
- **O que travou:**
- **Commits / links:**
