import { HashMap } from "./hashMap.js";

// 1. Create a new instance of HashMap
const test = new HashMap();

console.log("=== 1. Populating HashMap with 12 items (Reaching 0.75 Load Factor) ===");
test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

console.log(`Length: ${test.length()}`); // Expected: 12
console.log(`Capacity: ${test.capacity}`); // Expected: 16

console.log("\n=== 2. Overwriting existing nodes ===");
test.set('apple', 'dark red');
test.set('banana', 'bright yellow');

console.log(`Length (should remain 12): ${test.length()}`); // Expected: 12
console.log(`Capacity (should remain 16): ${test.capacity}`); // Expected: 16
console.log(`Apple value: ${test.get('apple')}`); // Expected: dark red

console.log("\n=== 3. Adding 13th item to exceed Load Factor and trigger resize() ===");
test.set('moon', 'silver');

console.log(`New Length: ${test.length()}`); // Expected: 13
console.log(`New Capacity (doubled): ${test.capacity}`); // Expected: 32

console.log("\n=== 4. Overwriting nodes after expansion ===");
test.set('moon', 'light silver');
console.log(`Length: ${test.length()}`); // Expected: 13
console.log(`Moon value: ${test.get('moon')}`); // Expected: light silver

console.log("\n=== 5. Testing other methods (get, has, remove, keys, values, entries) ===");
console.log(`has('lion'): ${test.has('lion')}`); // Expected: true
console.log(`has('sun'): ${test.has('sun')}`);   // Expected: false

console.log(`remove('carrot'): ${test.remove('carrot')}`); // Expected: true
console.log(`Length after removal: ${test.length()}`); // Expected: 12

console.log("\nKeys:", test.keys());
console.log("\nValues:", test.values());
console.log("\nEntries:", test.entries());

console.log("\n=== 6. Testing clear() ===");
test.clear();
console.log(`Length after clear: ${test.length()}`); // Expected: 0
console.log(`Capacity after clear: ${test.capacity}`); // Expected: 32