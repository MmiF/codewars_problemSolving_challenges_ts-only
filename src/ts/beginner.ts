// Challenge 1
// You get a non-negative integer n. Return the sum of its decimal digits.
// For example, the digits of 482 are 4, 8 and 2, so the answer is 14.

function sumOfDigits(n: number): number | string {
  // Write code here
  if (typeof n !== "number") return "provided argument must be number";

  const sumNums = String(n)
    .split("")
    .reduce((acc, num) => {
      return (acc += Number(num));
    }, 0);
  return sumNums;
}
let sumOfDigitsRes = sumOfDigits(123);
console.log(sumOfDigitsRes);

console.log(
  "---------------------------------------------------------------------------------",
);

// Challenge 2
// The factorial of a whole number n, written n!, is the product of every whole number from 1 up to n.
// For example, 4! = 1 × 2 × 3 × 4 = 24. By definition 0! = 1. Your function gets n and returns n!.

function factorial(n: number) {
  // Write code here
  if (typeof n !== "number") return;
  if (n <= 0 || n >= 12)
    return "provided argument should be abover zero and under twelve";
  let finalNum: number = 1;
  for (let i = 1; i <= n; i++) {
    finalNum *= i;
  }
  return finalNum;
}
const factorialRes = factorial(5);
console.log(factorialRes);

console.log(
  "---------------------------------------------------------------------------------",
);

// Challenge 3
// The Fibonacci numbers start with F(0) = 0 and F(1) = 1, and every later number is the sum of the two before it: F(n) = F(n-1) + F(n-2). The sequence begins 0, 1, 1, 2, 3, 5, 8, 13. Your function gets n and returns F(n).

function fib(n: number): number {
  // Write code here
  if (n <= 1) return n;
  let prev = 0;
  let curr = 1;

  for (let i = 2; i < n; i++) {
    [prev, curr] = [curr, prev + curr];
  }
  console.log(prev + curr);
  return prev + curr;
}
fib(4);
