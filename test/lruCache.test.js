const assert = require('assert');
const { LRUCache } = require('../src/lruCache');


const cache = new LRUCache(2);

// Basic test cases
cache.put(1, 1);
cache.put(2, 2);
assert.strictEqual(cache.get(1), 1, "Basic get failed");

cache.put(3, 3); // evicts key 2
assert.strictEqual(cache.get(2), -1, "LRU eviction failed");

cache.put(4, 4); // evicts key 1
assert.strictEqual(cache.get(1), -1, "LRU eviction order failed");
assert.strictEqual(cache.get(3), 3, "LRU get after eviction failed");
assert.strictEqual(cache.get(4), 4, "LRU latest value failed");

console.log("Basic LRU tests passed");

// Update existing key
const cache2 = new LRUCache(2);

cache2.put(1, 1);
cache2.put(2, 2);
cache2.put(1, 10); // update existing

assert.strictEqual(cache2.get(1), 10, "Update existing key failed");

console.log("Update tests passed");

// TTL tests
const cache3 = new LRUCache(2);
cache3.put(1, 1, 50); // expires in 50ms

setTimeout(() => {
    try {
        assert.strictEqual(cache3.get(1), -1, "TTL expiration failed");
        console.log("TTL expiration test passed");
    } catch (err) {
        console.error(err.message);
    }
}, 60);

// TTL + eviction interaction
const cache4 = new LRUCache(2);

cache4.put(1, 1, 10); // expires soon
cache4.put(2, 2);

setTimeout(() => {
    try {
        cache4.put(3, 3); // should remove expired (1), not 2

        assert.strictEqual(cache4.get(1), -1, "Expired key not removed");
        assert.strictEqual(cache4.get(2), 2, "Wrong eviction after expiration");

        console.log("TTL + eviction test passed");
    } catch (err) {
        console.error(err.message);
    }
}, 20);


// Edge cases

assert.throws(() => new LRUCache(0), "Invalid capacity should throw");


// Invalid TTL
const cache5 = new LRUCache(1);
assert.throws(() => cache5.put(1, 1, 0), "Invalid TTL should throw");

console.log("Edge case tests passed");


console.log("All synchronous tests passed!");