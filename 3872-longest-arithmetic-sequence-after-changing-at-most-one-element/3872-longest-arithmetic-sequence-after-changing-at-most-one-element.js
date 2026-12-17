/**
 * @param {number[]} nums
 * @return {number}
 */
function longestArithmetic(nums) {
  const n = nums.length;
  if (n <= 2) return n;

  // left[i]: length of longest arithmetic subarray ending at i (no changes)
  const left = new Array(n).fill(1);
  left[1] = 2;
  for (let i = 2; i < n; i++) {
    if (nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2]) {
      left[i] = left[i - 1] + 1;
    } else {
      left[i] = 2;
    }
  }

  // right[i]: length of longest arithmetic subarray starting at i (no changes)
  const right = new Array(n).fill(1);
  right[n - 2] = 2;
  for (let i = n - 3; i >= 0; i--) {
    if (nums[i + 1] - nums[i] === nums[i + 2] - nums[i + 1]) {
      right[i] = right[i + 1] + 1;
    } else {
      right[i] = 2;
    }
  }

  // Base case: extend the longest existing arithmetic run by 1 (capped at n)
  let maxLen = 0;
  for (let i = 0; i < n; i++) {
    maxLen = Math.max(maxLen, left[i], right[i]);
  }
  let ans = Math.min(n, maxLen + 1);

  // Try replacing nums[i] to bridge nums[i - 1] and nums[i + 1]
  for (let i = 1; i < n - 1; i++) {
    const totalGap = nums[i + 1] - nums[i - 1];
    if (totalGap % 2 !== 0) continue;

    const step = totalGap / 2;
    const leftCount =
      i >= 2 && nums[i - 1] - nums[i - 2] === step ? left[i - 1] : 1;
    const rightCount =
      i + 2 < n && nums[i + 2] - nums[i + 1] === step ? right[i + 1] : 1;

    // leftCount + 1 (the replaced element at i) + rightCount
    ans = Math.max(ans, leftCount + 1 + rightCount);
  }

  return ans;
}