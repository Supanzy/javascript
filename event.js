// An action that takes place ata particular time on a Website
// Types of Event
// 1. Keyboard Event: Occurs when you type on the key
// - onkeyup
// - onkeydown
// -onchange
// 2. Click Event  occurs when the mouse is clicked

// DOCUMENT OBJECT MODEL
const greet = () => {
    alert("This is an event")
}

let btn = document.getElementById("btn")
btn.onclick = () => {
    alert("I Love DOM")
}

// btn.addEventListener("click, greet")

DOM METHODS
Input keywords to manipulate html elements
- Style
- Remove
- Create 
- Append
- Set/Remove  Attribute
- Inner html
- Inner Text
- Value
- Class List
