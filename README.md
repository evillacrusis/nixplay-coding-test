# Nixplay Coding Test

This repo contains my solutions for the coding test.

There are two parts:

## Task 1 - Kth Largest Element
I used the Quickselect approach instead of sorting the whole array so it stays efficient on average (O(n)). It operates on a copy of the input array to avoid mutating the caller's data, and handles edge cases like invalid input and different values of k.

## Task 2 - LRU Cache with TTL
For this, I used a combination of a Map and a doubly linked list so that both `get` and `put` stay O(1).

Each entry can optionally have a TTL (in milliseconds). Expired items are:
- removed lazily when accessed (`get`)
- also cleaned up during `put` so they don't affect eviction order

If the cache is full after cleanup, it removes the least recently used item.

---

## Running the tests

Run all tests together:

```bash
npm test
```

Or run each test file individually:

```bash
node test/kthLargest.test.js
node test/lruCache.test.js
```
