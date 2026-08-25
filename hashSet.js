import { HashMap } from "./hashMap.js";

export class HashSet extends HashMap {
  // Add a key to the set (replaces set() since a Set stores unique keys only)
  add(key) {
    // We pass true as a dummy value because HashMap expects a (key, value) pair
    super.set(key, true);
  }

  // In a Set, values() are identical to keys()
  values() {
    return this.keys();
  }

  // Native JS Sets return [value, value] pairs for entries()
  entries() {
    const keysArray = this.keys();
    return keysArray.map(key => [key, key]);
  }
}