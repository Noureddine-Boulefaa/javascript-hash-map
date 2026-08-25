class Node {
  constructor(value = null, nextNode = null) {
    this.value = value;
    this.nextNode = nextNode;
  }
}

export class LinkedList {
  constructor() {
    this._head = null;
    this.length = 0;
  }

  append(value) {
    if (this._head === null) {
      this._head = new Node(value);
      this.length++;
      return;
    }
    let current = this._head;
    while (current.nextNode !== null) {
      current = current.nextNode;
    }
    current.nextNode = new Node(value);
    this.length++;
  }

  prepend(value) {
    const newNode = new Node(value, this._head);
    this._head = newNode;
    this.length++;
  }

  size() {
    return this.length;
  }

  head() {
    return this._head?.value;
  }

  tail() {
    if (this._head === null) return undefined;
    let current = this._head;
    while (current.nextNode !== null) {
      current = current.nextNode;
    }
    return current.value;
  }

  at(index) {
    if (this._head === null || index < 0) return undefined;
    let current = this._head;
    let count = 0;
    while (current !== null) {
      if (count === index) {
        return current.value;
      }
      current = current.nextNode;
      count++;
    }
    return undefined;
  }

  pop() {
    if (this._head === null) {
      return undefined;
    }
    let value = this._head.value;
    this._head = this._head.nextNode;
    this.length--;
    return value;
  }

  contains(value) {
    let current = this._head;
    while (current !== null) {
      if (current.value === value) {
        return true;
      }
      current = current.nextNode;
    }
    return false;
  }

  findIndex(value) {
    let current = this._head;
    let index = 0;
    while (current !== null) {
      if (current.value === value) {
        return index;
      }
      current = current.nextNode;
      index++;
    }
    return -1;
  }

  toString() {
    let result = "";
    let current = this._head;
    while (current !== null) {
      result += `( ${current.value} ) -> `;
      current = current.nextNode;
    }
    result += "null";
    return result;
  }

  insertAt(index, ...values) {
    if (index < 0 || index > this.length) {
      throw new RangeError("Index out of bounds");
    }
    if (values.length === 0) return;

    if (index === 0) {
      for (let i = values.length - 1; i >= 0; i--) {
        this._head = new Node(values[i], this._head);
        this.length++;
      }
      return;
    }

    let previous = this._head;
    for (let i = 0; i < index - 1; i++) {
      previous = previous.nextNode;
    }

    for (const value of values) {
      const newNode = new Node(value, previous.nextNode);
      previous.nextNode = newNode;
      previous = newNode;
      this.length++;
    }
  }

  removeAt(index) {
    if (index < 0 || index >= this.length) {
      throw new RangeError("Index out of bounds");
    }

    if (index === 0) {
      this._head = this._head.nextNode;
      this.length--;
      return;
    }

    let previous = this._head;
    for (let i = 0; i < index - 1; i++) {
      previous = previous.nextNode;
    }

    const toRemove = previous.nextNode;
    previous.nextNode = toRemove.nextNode;
    this.length--;
  }
}
