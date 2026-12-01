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
