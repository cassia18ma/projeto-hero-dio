# Escrevendo as classes de um jogo

**O que pode ser utilizado**

-   Variáveis;
-   Operadores;
-   Laços de repetição;
-   Estruturas de decisões;
-   Funções;
-   Classes e Objetos.

---

# Objetivo

-   Crie uma classe generica que represente um herói de uma aventura e que possua as seguintes propriedades:

*   nome;
*   idade;
*   tipo (ex: guerreiro, mago, monge, ninja)

Além disso, deve ter um método chamado atacar que deve atender os seguintes requisitos:

-   exibir a mensagem: "o {tipo} atacou usando {ataque}"
-   a onde o {tipo} deve ser concatenado com o tipo que está na propriedade da classe.
-   e no {ataque} deve seguir uma descrição diferente conforme o tipo, seguindo a tabela abaixo:

se o mago -> no ataque axibir (usou magia)
se guerreiro -> no ataque exibir (usou espada)
se monge -> no ataque exibir (usou artes marciais)
se ninja -> no ataque exibir (usou shuriken)

## Saida

Ao final deve exibir uma mensagem:

-   "O {tipo} atacou usando {ataque}"
    ex: mago atacou usando magia.
