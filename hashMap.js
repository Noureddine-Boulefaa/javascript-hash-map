import { LinkedList } from "./linkedLists.js";

export class HashMap {
  constructor(initialCapacity = 16, loadFactor = 0.75) {
    this.capacity = initialCapacity;
    this.loadFactor = loadFactor;
    this.buckets = new Array(this.capacity).fill(null);
    this.size = 0;
  }

  checkBounds(index) {
    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }
  }

  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;

    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  set(key, value) {
    if (!this.has(key) && (this.size + 1) / this.capacity > this.loadFactor) {
      this.resize();
    }
    const index = this.hash(key);
    this.checkBounds(index);

    if (this.buckets[index] === null) {
      const list = new LinkedList();
      list.append({ key, value });
      this.buckets[index] = list;
      this.size++;
      return;
    }
    const list = this.buckets[index];
    let current = list._head;

    while (current !== null) {
      if (current.value.key === key) {
        current.value.value = value;
        return;
      }
      current = current.nextNode;
    }

    list.append({ key, value });
    this.size++;
  }

  get(key) {
    const index = this.hash(key);
    this.checkBounds(index);

    if (this.buckets[index] !== null) {
      const list = this.buckets[index];
      let current = list._head;
      while (current !== null) {
        if (current.value.key === key) {
          return current.value.value;
        }
        current = current.nextNode;
      }
    }
    return null;
  }

  has(key) {
    return this.get(key) !== null;
  }

  remove(key) {
    const index = this.hash(key);
    this.checkBounds(index);

    if (this.buckets[index] !== null) {
      const list = this.buckets[index];
      let current = list._head;
      let count = 0;
      while (current !== null) {
        if (current.value.key === key) {
          list.removeAt(count);
          this.size--;
          return true;
        }
        current = current.nextNode;
        count++;
      }
      return false;
    }
  }

  length() {
    return this.size;
  }

  clear() {
    this.buckets = new Array(this.capacity).fill(null);
    this.size = 0;
  }

  keys() {
    const keysArray = [];

    for (let i = 0; i < this.capacity; i++) {
      if (this.buckets[i] !== null) {
        const list = this.buckets[i];
        let current = list._head;

        while (current !== null) {
          keysArray.push(current.value.key);
          current = current.nextNode;
        }
      }
    }

    return keysArray;
  }

  values() {
    const valuesArray = [];

    for (let i = 0; i < this.capacity; i++) {
      if (this.buckets[i] !== null) {
        const list = this.buckets[i];
        let current = list._head;

        while (current !== null) {
          valuesArray.push(current.value.value);
          current = current.nextNode;
        }
      }
    }

    return valuesArray;
  }

  entries() {
    const entriesArray = [];

    for (let i = 0; i < this.capacity; i++) {
      if (this.buckets[i] !== null) {
        const list = this.buckets[i];
        let current = list._head;

        while (current !== null) {
          const key = current.value.key;
          const value = current.value.value;
          entriesArray.push([key, value]);
          current = current.nextNode;
        }
      }
    }

    return entriesArray;
  }

  resize() {
    const oldBuckets = this.buckets;

    this.capacity *= 2;

    this.buckets = new Array(this.capacity).fill(null);
    this.size = 0;

    for (const bucket of oldBuckets) {
      if (bucket !== null) {
        let current = bucket._head;
        while (current !== null) {
          this.set(current.value.key, current.value.value);
          current = current.nextNode;
        }
      }
    }
  }
}
