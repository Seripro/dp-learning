const knapsack = (weights, values, capacity) => {
  const n = weights.length;

  const dp = Array.from({ length: n + 1 }, () => Array(capacity + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    const weight = weights[i - 1];
    const value = values[i - 1];

    for (let w = 1; w <= capacity; w++) {
      if (weight > w) {
        dp[i][w] = dp[i - 1][w];
      } else {
        dp[i][w] = Math.max(dp[i - 1][w], dp[i - 1][w - weight] + value);
      }
    }
  }

  return dp[n][capacity];
};

console.log(knapsack([2, 3, 4, 5], [3, 5, 6, 7], 8));
