import { HashSet } from "./hashSet.js";

const mySet = new HashSet();

mySet.add("apple");
mySet.add("banana");
mySet.add("apple"); 
mySet.add("carrot");

console.log(`Length: ${mySet.length()}`); 
console.log(`Has 'banana': ${mySet.has('banana')}`); 
console.log(`Has 'dog': ${mySet.has('dog')}`); 


console.log("Keys:", mySet.keys());
console.log("Values:", mySet.values());
console.log("Entries:", mySet.entries());


mySet.remove("banana");
console.log(`Length after removing 'banana': ${mySet.length()}`); 