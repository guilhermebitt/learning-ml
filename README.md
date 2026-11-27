# Perceptron Lab

Um laboratório visual e interativo para estudar os fundamentos de Machine Learning com um **Perceptron** implementado do zero em TypeScript.

O objetivo deste projeto não é ser uma biblioteca de ML nem um modelo de produção. É ser um espaço simples para experimentar: gerar dados, alterar hiperparâmetros, treinar o modelo e observar como a fronteira de decisão muda.

## O que o projeto demonstra

- geração aleatória de pontos bidimensionais;
- classificação binária de pontos acima e abaixo da função `f(x) = 2x + 1`;
- treinamento online do Perceptron, ponto a ponto;
- atualização dos pesos a partir do erro de classificação;
- visualização da função-alvo e da fronteira de decisão aprendida;
- alteração de quantidade de pontos, intervalo do gráfico, taxa de aprendizado e número de épocas;
- reinicialização do modelo com novos pesos aleatórios.

## Conceito por trás do experimento

Cada ponto é representado por duas entradas: `[x, y]`.

O Perceptron calcula uma soma ponderada:

```text
z = w1 * x + w2 * y + wb * 1
```

Se `z > 0`, a previsão é a classe `1`; caso contrário, é a classe `0`.

Durante o treinamento, os pesos são ajustados pela regra:

```text
w(i) = w(i) + taxaDeAprendizado * erro * entrada(i)
```

Como a classe é definida pela posição do ponto em relação a `y = 2x + 1`, o problema é linearmente separável. Portanto, o Perceptron deve conseguir aprender uma fronteira equivalente à reta-alvo, embora os pesos exatos possam ser diferentes.

## Tecnologias

- React
- TypeScript
- Vite
- Tailwind CSS
- Recharts

## Como executar

Pré-requisito: Node.js instalado (recomenda-se a versão LTS).

```bash
git clone <url-do-seu-repositorio>
cd learning-ml
npm install
npm run dev
```

Depois, abra no navegador o endereço exibido pelo Vite, normalmente `http://localhost:5173`.

## Scripts disponíveis

```bash
npm run dev      # inicia o ambiente de desenvolvimento
npm run build    # verifica os tipos e gera a build de produção
npm run lint     # executa o linter
npm run preview  # abre localmente a build gerada
```

## Como explorar o laboratório

1. Escolha a quantidade de pontos e o intervalo do eixo X.
2. Clique em **Update Chart** para gerar uma nova amostra.
3. Ajuste a taxa de aprendizado. Comece com `0.01`.
4. Defina a quantidade de épocas e clique em **Train Perceptron**.
5. Compare a reta tracejada (função-alvo) com a reta laranja (fronteira aprendida).
6. Use **Reset Perceptron** para reiniciar os pesos e observar outra execução.

## O que observar

- Uma taxa de aprendizado muito alta pode fazer a reta mudar demais a cada atualização.
- Uma taxa muito baixa pode exigir mais épocas para convergir.
- Os pesos podem variar entre execuções porque começam aleatoriamente.
- A forma da reta importa mais que os valores individuais dos pesos: múltiplos conjuntos de pesos podem representar a mesma fronteira de decisão.
- Este modelo só aprende separações lineares. Ele não resolve, por exemplo, o problema XOR com apenas uma camada.

## Próximos experimentos

- Mostrar acurácia e quantidade de erros após cada época.
- Permitir configurar outras funções-alvo.
- Adicionar ruído aos pontos para estudar dados não perfeitamente separáveis.
- Exibir a evolução dos pesos e do erro em gráficos.
- Implementar Adaline e uma rede neural com camada oculta para comparar os modelos.

---

Feito como laboratório pessoal de estudo de Machine Learning.
