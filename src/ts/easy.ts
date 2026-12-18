// challenge 1
// You get an array of integers nums. An element is a leader when it is greater than or equal to every element to its right. The last element has nothing to its right, so it is always a leader. Return every leader, in the order they appear in nums from left to right.

function leaders(nums: number[]): number[] {
  // Write code here
  let result: Array<number> = [];
  if (nums.length === 0) return [];

  let max = -Infinity;
  for (let i = nums.length - 1; i >= 0; i--) {
    const cur = nums[i]!;

    if (cur >= max) {
      result.push(cur);
      max = cur;
    }
  }
  return result;
}

console.log(leaders([12, 5, 9, 3, 6, 2, 5]));
