/**
 * Find the kth largest element in an unsorted array using Quickselect algorithm.
 * Time: O(n) average, O(n^2) worst case
 * Space: O(log n) average (recursion), O(n) worst case
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 * @throws {Error}
 */
function findKthLargest(nums, k) {
    if (!Array.isArray(nums) || nums.length === 0) {
        throw new Error("Invalid input");
    }
    if (k < 1 || k > nums.length) {
        throw new Error("Invalid input k");
    }
    // Work on a copy to avoid mutating the caller's array
    const copy = nums.slice();
    // Convert kth largest to index in sorted order
    const target = copy.length - k;
    return quickSelect(copy, 0, copy.length - 1, target);
}

function quickSelect(nums, left, right, target) {
    if (left === right) return nums[left];

    // Pick a random pivot to reduce chance of worst-case
    const randIdx = left + Math.floor(Math.random() * (right - left + 1));
    [nums[randIdx], nums[right]] = [nums[right], nums[randIdx]];
    const pivotPos = partition(nums, left, right);

    // If pivot is exactly where we need, return it
    if (pivotPos === target) return nums[pivotPos];

    // Otherwise recurse only on the side that contains the target index
    if (pivotPos < target) return quickSelect(nums, pivotPos + 1, right, target);
    return quickSelect(nums, left, pivotPos - 1, target);
}

function partition(nums, left, right) {
    const pivot = nums[right];
    let i = left;

    for (let j = left; j < right; j++) {
        // Move smaller elements to the left side
        if (nums[j] <= pivot) {
            [nums[i], nums[j]] = [nums[j], nums[i]];
            i++;
        }
    }

    // Place pivot in its correct sorted position
    [nums[i], nums[right]] = [nums[right], nums[i]];
    return i;
}

module.exports = { findKthLargest };