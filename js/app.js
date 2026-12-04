/* Mohamed Fetoh — Problem Solvers
   Fibonacci + Coin Exchange, plain JavaScript. No libraries, no server. */

(function () {
  'use strict';

  function showResult(el, html, isError) {
    el.innerHTML = html;
    el.classList.add('show');
    el.classList.toggle('error', !!isError);
  }

  /* ---------------- Fibonacci ----------------
     F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2).
     BigInt is used so big values of n still work exactly. */
  function fibonacci(n) {
    var seq = [0n, 1n];
    if (n === 0) return [0n];
    if (n === 1) return [0n, 1n];
    for (var i = 2; i <= n; i++) seq.push(seq[i - 1] + seq[i - 2]);
    return seq;
  }

  function solveFibonacci() {
    var input = document.getElementById('fib-n');
    var result = document.getElementById('fib-result');
    var n = Number(input.value);

    if (!Number.isInteger(n) || n < 0 || n > 1000) {
      showResult(result, '<div class="big">Please enter a whole number from 0 to 1000.</div>', true);
      return;
    }

    var seq = fibonacci(n);
    var value = seq[n];
    var html = '<p>F(' + n + ') =</p><div class="big">' + value.toString() + '</div>';
    html += '<p class="muted">That is ' + value.toString().length + ' digit' +
      (value.toString().length === 1 ? '' : 's') + '.</p>';

    if (n <= 100) {
      html += '<p><strong>Sequence from F(0) to F(' + n + '):</strong></p><div class="chips">' +
        seq.map(function (v) { return '<span class="chip">' + v.toString() + '</span>'; }).join('') +
        '</div>';
    } else {
      html += '<p><strong>First 20 terms:</strong></p><div class="chips">' +
        seq.slice(0, 20).map(function (v) { return '<span class="chip">' + v.toString() + '</span>'; }).join('') +
        '<span class="chip">…</span></div>' +
        '<p class="muted">The full sequence is too long to show for n over 100.</p>';
    }
    showResult(result, html, false);
  }

  /* ---------------- Coin Exchange ----------------
     Given coin denominations and an amount, find the fewest coins
     that add up to the amount (each coin can be used any number of times).
     Solved with dynamic programming: dp[i] = 1 + min(dp[i - coin]).
     Greedy (always take the biggest coin that fits) is NOT always optimal,
     e.g. coins [1, 5, 10, 21, 25], amount 63 -> greedy uses 6 coins,
     but the answer is 3 coins (21 + 21 + 21). */
  function minCoins(coins, amount) {
    var dp = new Array(amount + 1).fill(Infinity);
    var choice = new Array(amount + 1).fill(-1);
    dp[0] = 0;
    for (var i = 1; i <= amount; i++) {
      for (var j = 0; j < coins.length; j++) {
        var c = coins[j];
        if (c <= i && dp[i - c] + 1 < dp[i]) {
          dp[i] = dp[i - c] + 1;
          choice[i] = c;
        }
      }
    }
    if (!isFinite(dp[amount])) return null;
    var used = [];
    var rest = amount;
    while (rest > 0) {
      used.push(choice[rest]);
      rest -= choice[rest];
    }
    return { count: dp[amount], used: used };
  }

  function greedyCoins(coins, amount) {
    var sorted = coins.slice().sort(function (a, b) { return b - a; });
    var used = [];
    var rest = amount;
    for (var i = 0; i < sorted.length; i++) {
      while (rest >= sorted[i]) {
        used.push(sorted[i]);
        rest -= sorted[i];
      }
    }
    return rest === 0 ? used : null;
  }

  function breakdown(used) {
    var counts = {};
    used.forEach(function (c) { counts[c] = (counts[c] || 0) + 1; });
    return Object.keys(counts)
      .map(Number)
      .sort(function (a, b) { return b - a; })
      .map(function (c) { return counts[c] + ' × ' + c; })
      .join(' + ');
  }

  function solveCoinExchange() {
    var amountInput = document.getElementById('coin-amount');
    var denomsInput = document.getElementById('coin-denoms');
    var result = document.getElementById('coin-result');
    var amount = Number(amountInput.value);

    if (!Number.isInteger(amount) || amount < 0 || amount > 100000) {
      showResult(result, '<div class="big">Please enter a whole amount from 0 to 100000.</div>', true);
      return;
    }

    var coins = denomsInput.value.split(',')
      .map(function (s) { return Number(s.trim()); })
      .filter(function (v) { return Number.isInteger(v) && v > 0; });
    coins = Array.from(new Set(coins)).sort(function (a, b) { return a - b; });

    if (coins.length === 0) {
      showResult(result, '<div class="big">Please enter at least one coin value, like 25, 10, 5, 1.</div>', true);
      return;
    }

    if (amount === 0) {
      showResult(result, '<div class="big">0 coins — the amount is already 0.</div>', false);
      return;
    }

    var best = minCoins(coins, amount);
    if (!best) {
      showResult(result,
        '<div class="big">Not possible</div>' +
        '<p>Amount ' + amount + ' cannot be made with coins [' + coins.join(', ') + '].</p>',
        true);
      return;
    }

    var html = '<p>Minimum coins for <strong>' + amount + '</strong> with coins [' +
      coins.join(', ') + ']:</p>' +
      '<div class="big">' + best.count + ' coin' + (best.count === 1 ? '' : 's') + '</div>' +
      '<p><strong>Coins used:</strong> ' + breakdown(best.used) + '</p>' +
      '<div class="chips">' +
      best.used.map(function (c) { return '<span class="chip coin">' + c + '</span>'; }).join('') +
      '</div>';

    var greedy = greedyCoins(coins, amount);
    if (greedy && greedy.length !== best.count) {
      html += '<p class="muted">Greedy (biggest coin first) would use ' + greedy.length +
        ' coins — dynamic programming beats it here.</p>';
    }
    showResult(result, html, false);
  }

  /* ---------------- Wire up the pages ---------------- */
  var fibBtn = document.getElementById('fib-solve');
  if (fibBtn) {
    fibBtn.addEventListener('click', solveFibonacci);
    document.getElementById('fib-n').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') solveFibonacci();
    });
  }

  var coinBtn = document.getElementById('coin-solve');
  if (coinBtn) {
    coinBtn.addEventListener('click', solveCoinExchange);
    document.getElementById('coin-amount').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') solveCoinExchange();
    });
    document.getElementById('coin-denoms').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') solveCoinExchange();
    });
  }
})();
