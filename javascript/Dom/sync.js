// Synchronous DOM Operations - How JavaScript Executes Code Line by Line

console.log("=== Synchronous DOM Operations Demo ===");

// Demo 1: Basic Synchronous Operations
document.getElementById("syncBtn1").addEventListener("click", function() {
    console.log("Demo 1: Starting synchronous operations");

    const output1 = document.getElementById("output1");

    // Step 1: Get current time (synchronous)
    const startTime = Date.now();
    console.log("Step 1: Got start time -", startTime);

    // Step 2: Update DOM element (synchronous)
    output1.textContent = "Step 1: Got start time - " + startTime;
    console.log("Step 2: Updated DOM with start time");

    // Step 3: Perform calculation (synchronous)
    let sum = 0;
    for (let i = 0; i < 1000000; i++) {
        sum += i;
    }
    console.log("Step 3: Completed calculation, sum =", sum);

    // Step 4: Update DOM again (synchronous)
    output1.textContent += "\nStep 3: Calculation completed, sum = " + sum;
    console.log("Step 4: Updated DOM with calculation result");

    // Step 5: Get end time (synchronous)
    const endTime = Date.now();
    console.log("Step 5: Got end time -", endTime);

    // Step 6: Final DOM update (synchronous)
    output1.textContent += "\nStep 5: Total time taken: " + (endTime - startTime) + "ms";
    console.log("Demo 1: All synchronous operations completed");
});

// Demo 2: Sequential DOM Manipulations
document.getElementById("syncBtn2").addEventListener("click", function() {
    console.log("Demo 2: Starting sequential DOM manipulations");

    const output2 = document.getElementById("output2");

    // Step 1: Create element (synchronous)
    const newDiv = document.createElement("div");
    newDiv.textContent = "Step 1: New element created";
    console.log("Step 1: Element created");

    // Step 2: Add to DOM (synchronous)
    output2.appendChild(newDiv);
    console.log("Step 2: Element added to DOM");

    // Step 3: Modify style (synchronous)
    newDiv.style.color = "blue";
    newDiv.style.fontWeight = "bold";
    console.log("Step 3: Style modified");

    // Step 4: Add more content (synchronous)
    const newPara = document.createElement("p");
    newPara.textContent = "Step 4: Another element added";
    output2.appendChild(newPara);
    console.log("Step 4: Another element added");

    // Step 5: Modify existing content (synchronous)
    newDiv.textContent += " - Modified!";
    console.log("Step 5: Content modified");

    console.log("Demo 2: All sequential manipulations completed");
});

// Demo 3: Synchronous vs Asynchronous (setTimeout)
document.getElementById("syncBtn3").addEventListener("click", function() {
    console.log("Demo 3: Starting sync vs async demo");

    const output3 = document.getElementById("output3");

    // Synchronous operations
    output3.textContent = "Step 1: Synchronous - Immediate execution\n";
    console.log("Step 1: Synchronous operation");

    output3.textContent += "Step 2: Synchronous - Still immediate\n";
    console.log("Step 2: Synchronous operation");

    // Asynchronous operation
    setTimeout(() => {
        output3.textContent += "Step 3: Asynchronous - Executed after 2 seconds\n";
        console.log("Step 3: Asynchronous operation (after timeout)");
    }, 2000);

    output3.textContent += "Step 4: Synchronous - Executed immediately after setTimeout\n";
    console.log("Step 4: Synchronous operation after setTimeout");

    console.log("Demo 3: Main thread continues, async callback will execute later");
});

// Demo 4: Blocking Operations
document.getElementById("syncBtn4").addEventListener("click", function() {
    console.log("Demo 4: Starting blocking operations demo");

    const output4 = document.getElementById("output4");

    // Start blocking operation
    output4.textContent = "Step 1: Starting blocking calculation...\n";
    console.log("Step 1: Starting blocking calculation");

    const startTime = Date.now();

    // This is a synchronous blocking operation
    let result = 0;
    for (let i = 0; i < 50000000; i++) {
        result += Math.sin(i) * Math.cos(i);
    }

    const endTime = Date.now();

    output4.textContent += "Step 2: Blocking calculation completed\n";
    output4.textContent += "Result: " + result.toFixed(2) + "\n";
    output4.textContent += "Time taken: " + (endTime - startTime) + "ms\n";
    output4.textContent += "Notice: UI was blocked during calculation!";

    console.log("Demo 4: Blocking operation completed, UI was unresponsive");
});

// Additional explanation in console
console.log("\n=== How Synchronous JavaScript Works ===");
console.log("1. JavaScript executes code line by line in a single thread");
console.log("2. DOM operations are synchronous - they happen immediately");
console.log("3. Long-running operations block the main thread");
console.log("4. UI becomes unresponsive during synchronous blocking operations");
console.log("5. Asynchronous operations (like setTimeout) don't block the thread");
console.log("6. Event handlers are called synchronously when events occur");
console.log("7. All DOM manipulations happen in the same execution context");
