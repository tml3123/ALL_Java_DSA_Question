// DOM Events Learning - Examples of various events

// 1. Click Event
const clickBtn = document.getElementById("clickBtn");
clickBtn.addEventListener("click", () => {
    console.log("Click event triggered");
    alert("Button clicked!");
});

// 2. Double Click Event
const dblClickBtn = document.getElementById("dblClickBtn");
dblClickBtn.addEventListener("dblclick", () => {
    console.log("Double click event triggered");
    alert("Button double clicked!");
});

// 3. Mouse Over Event
const mouseBox = document.getElementById("mouseBox");
mouseBox.addEventListener("mouseover", () => {
    console.log("Mouse over event triggered");
    mouseBox.style.backgroundColor = "lightgreen";
});

// 4. Mouse Out Event
mouseBox.addEventListener("mouseout", () => {
    console.log("Mouse out event triggered");
    mouseBox.style.backgroundColor = "lightblue";
});

// 5. Mouse Down Event
mouseBox.addEventListener("mousedown", () => {
    console.log("Mouse down event triggered");
    mouseBox.style.border = "2px solid red";
});

// 6. Mouse Up Event
mouseBox.addEventListener("mouseup", () => {
    console.log("Mouse up event triggered");
    mouseBox.style.border = "none";
});

// 7. Input Event (fires on every keystroke)
const inputField = document.getElementById("inputField");
const output = document.getElementById("output");
inputField.addEventListener("input", (e) => {
    console.log("Input event triggered:", e.target.value);
    output.textContent = "You typed: " + e.target.value;
});

// 8. Change Event (fires when value changes and loses focus)
inputField.addEventListener("change", (e) => {
    console.log("Change event triggered:", e.target.value);
    output.textContent += " (Changed)";
});

// 9. Focus Event
inputField.addEventListener("focus", () => {
    console.log("Focus event triggered");
    inputField.style.backgroundColor = "yellow";
});

// 10. Blur Event
inputField.addEventListener("blur", () => {
    console.log("Blur event triggered");
    inputField.style.backgroundColor = "white";
});

// 11. Key Down Event
inputField.addEventListener("keydown", (e) => {
    console.log("Key down event triggered:", e.key);
});

// 12. Key Up Event
inputField.addEventListener("keyup", (e) => {
    console.log("Key up event triggered:", e.key);
});

// 13. Form Submit Event
const myForm = document.getElementById("myForm");
myForm.addEventListener("submit", (e) => {
    e.preventDefault(); // Prevent actual form submission
    console.log("Form submit event triggered");
    alert("Form submitted!");
});

// 14. Select Change Event
const selectBox = document.getElementById("selectBox");
selectBox.addEventListener("change", (e) => {
    console.log("Select change event triggered:", e.target.value);
    alert("Selected: " + e.target.value);
});

// 15. Window Load Event
window.addEventListener("load", () => {
    console.log("Window load event triggered");
    alert("Page loaded!");
});

// 16. Window Resize Event
window.addEventListener("resize", () => {
    console.log("Window resize event triggered");
    console.log("Window size:", window.innerWidth, "x", window.innerHeight);
});

// 17. Window Scroll Event
window.addEventListener("scroll", () => {
    console.log("Window scroll event triggered");
    console.log("Scroll position:", window.scrollY);
});

// 18. Drag Start Event
const dragBox = document.getElementById("dragBox");
dragBox.addEventListener("dragstart", (e) => {
    console.log("Drag start event triggered");
    e.dataTransfer.setData("text/plain", "Dragged item");
});

// 19. Drag Over Event
document.addEventListener("dragover", (e) => {
    e.preventDefault(); // Allow drop
    console.log("Drag over event triggered");
});

// 20. Drop Event
document.addEventListener("drop", (e) => {
    e.preventDefault();
    console.log("Drop event triggered");
    const data = e.dataTransfer.getData("text/plain");
    console.log("Dropped data:", data);
});

// 21. Drag End Event
dragBox.addEventListener("dragend", () => {
    console.log("Drag end event triggered");
});

// 22. Copy Event
const textArea = document.getElementById("textArea");
textArea.addEventListener("copy", (e) => {
    console.log("Copy event triggered");
    alert("Text copied!");
});

// 23. Paste Event
textArea.addEventListener("paste", (e) => {
    console.log("Paste event triggered");
    alert("Text pasted!");
});

// 24. Cut Event
textArea.addEventListener("cut", (e) => {
    console.log("Cut event triggered");
    alert("Text cut!");
});

// 25. Context Menu Event (Right-click)
const contextMenuBox = document.getElementById("contextMenuBox");
contextMenuBox.addEventListener("contextmenu", (e) => {
    e.preventDefault(); // Prevent default context menu
    console.log("Context menu event triggered");
    alert("Right-click detected!");
});

// 26. Wheel Event (Mouse wheel scroll)
window.addEventListener("wheel", (e) => {
    console.log("Wheel event triggered:", e.deltaY);
});

// 27. Touch Start Event (for touch devices)
document.addEventListener("touchstart", (e) => {
    console.log("Touch start event triggered");
    console.log("Touches:", e.touches.length);
});

// 28. Touch End Event
document.addEventListener("touchend", (e) => {
    console.log("Touch end event triggered");
});

// 29. Touch Move Event
document.addEventListener("touchmove", (e) => {
    console.log("Touch move event triggered");
});

// 30. Before Unload Event (fires before page unloads)
window.addEventListener("beforeunload", (e) => {
    console.log("Before unload event triggered");
    // e.preventDefault(); // Uncomment to prompt user
    // e.returnValue = ''; // For older browsers
});

// 31. Online Event
window.addEventListener("online", () => {
    console.log("Online event triggered");
    alert("You are online!");
});

// 32. Offline Event
window.addEventListener("offline", () => {
    console.log("Offline event triggered");
    alert("You are offline!");
});

// 33. Animation Start Event (if we add CSS animation)
dragBox.addEventListener("animationstart", () => {
    console.log("Animation start event triggered");
});

// 34. Animation End Event
dragBox.addEventListener("animationend", () => {
    console.log("Animation end event triggered");
});

// 35. Transition End Event
mouseBox.addEventListener("transitionend", () => {
    console.log("Transition end event triggered");
});

// Note: To see animation/transition events, add CSS animations or transitions to elements.


document.getElementById('river').onclick=function(){
    alert("owl :")
}