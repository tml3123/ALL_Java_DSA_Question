// JavaScript For Loops - All Ways to Use For Loops

console.log("=== Basic For Loop ===");
for (let i = 0; i < 5; i++) {
    console.log("Basic for loop iteration:", i);
}

console.log("\n=== For Loop with Different Increment ===");
for (let i = 0; i < 10; i += 2) {
    console.log("Even numbers:", i);
}

console.log("\n=== For Loop with Decrement ===");
for (let i = 10; i > 0; i--) {
    console.log("Countdown:", i);
}

console.log("\n=== For Loop with Break ===");
for (let i = 0; i < 10; i++) {
    if (i === 5) {
        console.log("Breaking at:", i);
        break;
    }
    console.log("Iteration:", i);
}

console.log("\n=== For Loop with Continue ===");
for (let i = 0; i < 10; i++) {
    if (i % 2 === 0) {
        continue; // Skip even numbers
    }
    console.log("Odd number:", i);
}

console.log("\n=== Nested For Loops ===");
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(`Nested: i=${i}, j=${j}`);
    }
}

console.log("\n=== For...In Loop (for Objects) ===");
const person = { name: "John", age: 30, city: "New York" };
for (let key in person) {
    console.log(`${key}: ${person[key]}`);
}

console.log("\n=== For...In Loop (for Arrays - not recommended) ===");
const fruits = ["apple", "banana", "orange"];
for (let index in fruits) {
    console.log(`Index ${index}: ${fruits[index]}`);
}

console.log("\n=== For...Of Loop (for Arrays) ===");
for (let fruit of fruits) {
    console.log("Fruit:", fruit);
}

console.log("\n=== For...Of Loop (for Strings) ===");
const message = "Hello";
for (let char of message) {
    console.log("Character:", char);
}

console.log("\n=== For...Of Loop (for Sets) ===");
const mySet = new Set([1, 2, 3, 4, 5]);
for (let value of mySet) {
    console.log("Set value:", value);
}

console.log("\n=== For...Of Loop (for Maps) ===");
const myMap = new Map([["a", 1], ["b", 2], ["c", 3]]);
for (let [key, value] of myMap) {
    console.log(`Map: ${key} = ${value}`);
}

console.log("\n=== Array.forEach (not a for loop, but similar) ===");
fruits.forEach((fruit, index) => {
    console.log(`forEach: Index ${index} - ${fruit}`);
});

console.log("\n=== For Loop with Array Length ===");
const numbers = [10, 20, 30, 40, 50];
for (let i = 0; i < numbers.length; i++) {
    console.log(`Array[${i}] = ${numbers[i]}`);
}

console.log("\n=== For Loop with Dynamic Array Modification ===");
const dynamicArray = [1, 2, 3, 4, 5];
for (let i = 0; i < dynamicArray.length; i++) {
    if (dynamicArray[i] % 2 === 0) {
        dynamicArray.splice(i, 1); // Remove even numbers
        i--; // Adjust index after removal
    }
}
console.log("Array after removing evens:", dynamicArray);

console.log("\n=== For Loop with Multiple Variables ===");
for (let i = 0, j = 10; i < 5; i++, j--) {
    console.log(`i=${i}, j=${j}`);
}

console.log("\n=== For Loop with No Initialization ===");
let k = 0;
for (; k < 3; k++) {
    console.log("No init for loop:", k);
}

console.log("\n=== For Loop with No Condition (infinite - but we'll break) ===");
let m = 0;
for (;;) {
    console.log("Infinite loop iteration:", m);
    m++;
    if (m >= 3) break;
}

console.log("\n=== For Loop with Objects (alternative to for...in) ===");

const obj = { x: 1, y: 2, z: 3 };

const keys = Object.keys(obj);
for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    console.log(`${key}: ${obj[key]}`);
}

console.log("\n=== For Loop with Objects (using Object.entries) ===");
const entries = Object.entries(obj);
for (let i = 0; i < entries.length; i++) {
    const [key, value] = entries[i];
    console.log(`${key}: ${value}`);
}


//=======print key using Of in for loop in object
console.log("====print key using Of in for loop in object=====");


const ob={a:1,b:2,c:3}
ob.d=4;
for(const key of Object.keys(ob)){
    console.log(key);
    
}