// dp[i]はi段の階段を登る時の場合の数（一度に登れるのは1段か2段）
// 初期条件：dp[1]=1, dp[2]=2
// 漸化式：dp[i] = dp[i-1] + dp[i-2]
const climbStairs = (n) => {
  const dp = [0, 1, 2];
  if (n <= 0) return;
  if (n <= 2) return dp[n];
  for (let i = 3; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }
  return dp[n];
};

console.log(climbStairs(10));
