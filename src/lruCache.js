class Node {
    constructor(key, value, expireAt = null){
        this.key = key;
        this.value = value;
        this.expireAt = expireAt;
        this.prev = null;
        this.next = null;
    }
}

/**
 * LRU Cache with TTL support
 * - get(key): O(1)
 * - put(key, value, ttl): O(1) average
 * - Evicts least recently used item when capacity is exceeded
 * - Automatically removes expired items on access and insertion
 */
class LRUCache{
    constructor(capacity){
        if(capacity <= 0) throw new Error('Invalid capacity');
        this.capacity = capacity;
        this.map = new Map();
        this.head = new Node(null, null); // Dummy head
        this.tail = new Node(null, null); // Dummy tail
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }

    // Get value by key, return -1 if not found or expired
    get(key){
        if(!this.map.has(key)) return -1;
        const node = this.map.get(key);
        if(this._isExpired(node)){
            this._removeNode(node);
            this.map.delete(key);
            return -1;
        }
        this._moveToHead(node);
        return node.value;
    }

    // Put key-value pair with optional TTL (in milliseconds)
    put(key, value, ttl = null){
        let expireAt = null;
        if(ttl !== null){
            if(ttl <= 0) throw new Error('Invalid TTL');
            expireAt = Date.now() + ttl;
        }

        // Update existing key (even if expired, treat as a fresh put)
        if(this.map.has(key)){
            const node = this.map.get(key);
            // If expired, remove and treat as a new insert
            if(this._isExpired(node)){
                this._removeNode(node);
                this.map.delete(key);
            } else {
                node.value = value;
                node.expireAt = expireAt;
                this._moveToHead(node);
                return;
            }
        }

        const newNode = new Node(key, value, expireAt);

        this.map.set(key, newNode);
        this._addToHead(newNode);

        // Cleanup expired items before enforcing capacity
        this._cleanupExpired();
        
        if(this.map.size > this.capacity){
            const lru = this._removeTail();
            if(lru) this.map.delete(lru.key);
        }
    }

    // Check if node is expired
    _isExpired(node){
        return node.expireAt !== null && Date.now() > node.expireAt;
    }

    // Add node right after head
    _addToHead(node){
        node.next = this.head.next;
        node.prev = this.head;

        this.head.next.prev = node;
        this.head.next = node;
    }

    // Remove node from linked list
    _removeNode(node){
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    // Move node to most recently used position
    _moveToHead(node){
        this._removeNode(node);
        this._addToHead(node);
    }

    // Remove least recently used item
    _removeTail(){
        const node = this.tail.prev;
        if(node === this.head) return null; // Guard: list is empty
        this._removeNode(node);
        return node;
    }

    // Cleanup expired items on each put to prevent memory bloat
    _cleanupExpired(){
        let current = this.head.next;
        while(current !== this.tail){
            if(this._isExpired(current)){
                const toRemove = current;
                current = current.next;
                this._removeNode(toRemove);
                this.map.delete(toRemove.key);
            } else {
                current = current.next;
            }
        }
    }
}

module.exports = { LRUCache };