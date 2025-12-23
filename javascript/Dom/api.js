// DOM APIs in JavaScript - Comprehensive Examples

console.log("=== DOM APIs Learning Demo ===");

// 1. Document API Examples
document.getElementById("docBtn").addEventListener("click", function() {
    console.log("--- Document API Examples ---");

    const docOutput = document.getElementById("docOutput");
    docOutput.innerHTML = ""; // Clear previous content

    // document.getElementById()
    const testPara = document.getElementById("testPara");
    docOutput.innerHTML += "<p><strong>getElementById:</strong> Found element: " + testPara.textContent + "</p>";

    // document.querySelector()
    const firstLi = document.querySelector("li");
    docOutput.innerHTML += "<p><strong>querySelector:</strong> First li: " + firstLi.textContent + "</p>";

    // document.querySelectorAll()
    const allLis = document.querySelectorAll("li");
    docOutput.innerHTML += "<p><strong>querySelectorAll:</strong> Found " + allLis.length + " li elements</p>";

    // document.createElement()
    const newElement = document.createElement("div");
    newElement.textContent = "Created with createElement";
    newElement.style.backgroundColor = "lightblue";
    docOutput.appendChild(newElement);

    // document.createTextNode()
    const textNode = document.createTextNode(" - Text node created");
    newElement.appendChild(textNode);

    console.log("Document API examples completed");
});

// 2. Element API Examples
document.getElementById("elemBtn").addEventListener("click", function() {
    console.log("--- Element API Examples ---");

    const elemOutput = document.getElementById("elemOutput");
    elemOutput.innerHTML = "";

    const testPara = document.getElementById("testPara");

    // element.innerHTML
    elemOutput.innerHTML += "<p><strong>innerHTML:</strong> " + testPara.innerHTML + "</p>";

    // element.textContent
    elemOutput.innerHTML += "<p><strong>textContent:</strong> " + testPara.textContent + "</p>";

    // element.innerText
    elemOutput.innerHTML += "<p><strong>innerText:</strong> " + testPara.innerText + "</p>";

    // element.style
    testPara.style.color = "red";
    testPara.style.fontSize = "20px";
    elemOutput.innerHTML += "<p><strong>style:</strong> Changed paragraph color to red and size to 20px</p>";

    // element.classList
    testPara.classList.add("highlight");
    elemOutput.innerHTML += "<p><strong>classList.add:</strong> Added 'highlight' class</p>";

    // element.getAttribute() and setAttribute()
    testPara.setAttribute("data-test", "example");
    const attrValue = testPara.getAttribute("data-test");
    elemOutput.innerHTML += "<p><strong>getAttribute/setAttribute:</strong> Set and got data-test: " + attrValue + "</p>";

    console.log("Element API examples completed");
});

// 3. Node API Examples
document.getElementById("nodeBtn").addEventListener("click", function() {
    console.log("--- Node API Examples ---");

    const nodeOutput = document.getElementById("nodeOutput");
    nodeOutput.innerHTML = "";

    const testList = document.getElementById("testList");
    const firstLi = testList.firstElementChild;

    // node.parentNode
    nodeOutput.innerHTML += "<p><strong>parentNode:</strong> " + firstLi.parentNode.tagName + "</p>";

    // node.childNodes
    nodeOutput.innerHTML += "<p><strong>childNodes:</strong> " + testList.childNodes.length + " child nodes</p>";

    // node.children
    nodeOutput.innerHTML += "<p><strong>children:</strong> " + testList.children.length + " element children</p>";

    // node.nextSibling and previousSibling
    const secondLi = firstLi.nextElementSibling;
    nodeOutput.innerHTML += "<p><strong>nextElementSibling:</strong> " + (secondLi ? secondLi.textContent : "none") + "</p>";

    // node.appendChild()
    const newLi = document.createElement("li");
    newLi.textContent = "Appended with appendChild";
    testList.appendChild(newLi);
    nodeOutput.innerHTML += "<p><strong>appendChild:</strong> Added new list item</p>";

    // node.insertBefore()
    const anotherLi = document.createElement("li");
    anotherLi.textContent = "Inserted with insertBefore";
    testList.insertBefore(anotherLi, firstLi);
    nodeOutput.innerHTML += "<p><strong>insertBefore:</strong> Inserted before first item</p>";

    // node.removeChild()
    if (testList.children.length > 2) {
        testList.removeChild(testList.children[1]);
        nodeOutput.innerHTML += "<p><strong>removeChild:</strong> Removed second item</p>";
    }

    // node.cloneNode()
    const clonedLi = firstLi.cloneNode(true);
    clonedLi.textContent = "Cloned with cloneNode";
    testList.appendChild(clonedLi);
    nodeOutput.innerHTML += "<p><strong>cloneNode:</strong> Cloned and added element</p>";

    console.log("Node API examples completed");
});

// 4. Web APIs (DOM-related) Examples
document.getElementById("webBtn").addEventListener("click", function() {
    console.log("--- Web APIs Examples ---");

    const webOutput = document.getElementById("webOutput");
    webOutput.innerHTML = "";

    // Window API
    webOutput.innerHTML += "<p><strong>window.innerWidth:</strong> " + window.innerWidth + "</p>";
    webOutput.innerHTML += "<p><strong>window.innerHeight:</strong> " + window.innerHeight + "</p>";

    // Location API
    webOutput.innerHTML += "<p><strong>location.href:</strong> " + location.href + "</p>";
    webOutput.innerHTML += "<p><strong>location.pathname:</strong> " + location.pathname + "</p>";

    // Navigator API
    webOutput.innerHTML += "<p><strong>navigator.userAgent:</strong> " + navigator.userAgent.substring(0, 50) + "...</p>";
    webOutput.innerHTML += "<p><strong>navigator.language:</strong> " + navigator.language + "</p>";

    // Local Storage API
    localStorage.setItem("testKey", "testValue");
    const storedValue = localStorage.getItem("testKey");
    webOutput.innerHTML += "<p><strong>localStorage:</strong> Set and retrieved: " + storedValue + "</p>";

    // Session Storage API
    sessionStorage.setItem("sessionKey", "sessionValue");
    const sessionValue = sessionStorage.getItem("sessionKey");
    webOutput.innerHTML += "<p><strong>sessionStorage:</strong> Set and retrieved: " + sessionValue + "</p>";

    // Geolocation API (with permission check)
    if ("geolocation" in navigator) {
        webOutput.innerHTML += "<p><strong>Geolocation:</strong> Available (permission needed for actual use)</p>";
    } else {
        webOutput.innerHTML += "<p><strong>Geolocation:</strong> Not available</p>";
    }

    console.log("Web APIs examples completed");
});

// 5. CSSOM API Examples
document.getElementById("cssBtn").addEventListener("click", function() {
    console.log("--- CSSOM API Examples ---");

    const cssOutput = document.getElementById("cssOutput");
    cssOutput.innerHTML = "";

    const testPara = document.getElementById("testPara");

    // window.getComputedStyle()
    const computedStyle = window.getComputedStyle(testPara);
    cssOutput.innerHTML += "<p><strong>getComputedStyle color:</strong> " + computedStyle.color + "</p>";
    cssOutput.innerHTML += "<p><strong>getComputedStyle fontSize:</strong> " + computedStyle.fontSize + "</p>";

    // element.style (CSSStyleDeclaration)
    testPara.style.backgroundColor = "lightyellow";
    testPara.style.padding = "10px";
    cssOutput.innerHTML += "<p><strong>element.style:</strong> Set background and padding</p>";

    // CSSStyleDeclaration properties
    cssOutput.innerHTML += "<p><strong>style.cssText:</strong> " + testPara.style.cssText.substring(0, 50) + "...</p>";

    // classList API
    testPara.classList.toggle("highlight");
    cssOutput.innerHTML += "<p><strong>classList.toggle:</strong> Toggled highlight class</p>";

    // CSS Rules and Stylesheets (basic example)
    const styleSheet = document.styleSheets[0];
    if (styleSheet) {
        cssOutput.innerHTML += "<p><strong>styleSheets:</strong> Found " + document.styleSheets.length + " stylesheet(s)</p>";
    }

    console.log("CSSOM API examples completed");
});

// Additional console explanations
console.log("\n=== DOM APIs Overview ===");
console.log("1. Document API: Methods for accessing document elements");
console.log("2. Element API: Properties and methods for HTML elements");
console.log("3. Node API: Methods for manipulating the DOM tree");
console.log("4. Web APIs: Browser-provided APIs (window, navigator, storage, etc.)");
console.log("5. CSSOM API: APIs for manipulating CSS styles and rules");
console.log("All DOM APIs work synchronously and manipulate the document in real-time!");
