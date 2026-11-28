const fib = (n) => {
  if (n <= 1) return n;
  const dp = [0, 1];
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }
  return dp[n];
};

const start = performance.now() * 1000;
console.log(fib(100));
const end = performance.now() * 1000;
console.log(`実行時間（秒）：${end - start}`);
