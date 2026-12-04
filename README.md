# Fibonacci & Coin Exchange

Two classic problems, solved in the browser — plain HTML, CSS and JavaScript.
Built by **Mohamed Fetoh**.

## Pages

| Page | What it does |
| --- | --- |
| `index.html` | Home page with links to both solvers |
| `fibonacci.html` | Enter `n`, press Solve, get F(n) and the sequence up to it |
| `coin-exchange.html` | Enter an amount and coin values, press Solve, get the fewest coins that make the amount |

The navigation bar at the top floats (sticky) and links between the three pages.

## The problems

### Fibonacci

F(0) = 0, F(1) = 1, F(n) = F(n − 1) + F(n − 2).
The sequence starts 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55…
The solver uses `BigInt`, so it works exactly even for big values of n (up to 1000).

### Coin Exchange (Coin Change)

Given coin denominations and a target amount, find the **minimum number of coins**
that adds up to the amount. Each coin can be used any number of times.
If the amount cannot be made, the page says so.

Solved with dynamic programming: `dp[i] = 1 + min(dp[i − coin])`.
The greedy way (always take the biggest coin that fits) is not always right —
for example, coins [1, 5, 10, 21, 25] and amount 63: greedy uses 6 coins,
but the real answer is 3 coins (21 + 21 + 21). The page points this out when it happens.

## Run it

Just open `index.html` in a browser — no build step, no server needed.
Or enable GitHub Pages on this repository and share the link.
