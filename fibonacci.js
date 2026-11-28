// n = 0,1,2...
const fib = (n) => {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
};

const start = performance.now() / 1000;
console.log(fib(100));
const end = performance.now() / 1000;
console.log(`実行時間（秒）：${end - start}`);
