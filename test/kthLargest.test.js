const assert = require("assert");
const { findKthLargest } = require("../src/kthLargest");

console.log("Running tests for findKthLargest...");

// Basic test cases
assert.strictEqual(findKthLargest([3,2,1,5,6,4], 2), 5, "Basic test case 1 failed");
assert.strictEqual(findKthLargest([3,2,3,1,2,4,5,5,6], 4), 4, "Duplicates case failed");

// Edge cases
assert.strictEqual(findKthLargest([1], 1), 1, "Single element test case failed");
assert.strictEqual(findKthLargest([2,1], 1), 2, "k=1 (largest) failed");
assert.strictEqual(findKthLargest([2,1], 2), 1, "k=n (smallest) failed");

// Negative and mixed numbers
assert.strictEqual(findKthLargest([-1,-2,-3,-4,-5], 1), -1, "All negative numbers failed");
assert.strictEqual(findKthLargest([-1,0,1], 2), 0, "Mixed negative and positive numbers failed");

// Error handling
assert.throws(() => findKthLargest([], 1), "Empty array should throw");
assert.throws(() => findKthLargest([1,2], 0), "k=0 should throw");
assert.throws(() => findKthLargest([1,2], 3), "k > array length should throw");

console.log("All tests passed!");