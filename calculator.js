let display = document.getElementById("display")
let buttons = document.querySelectorAll(",buttons button")

buttons.forEach(button => {
    let value = button.textContent;
    button.onclick = () => 
    if (value === "C") {
            display.value = ""
        }else if (value "DEL"){
            display.value = display.value.slice (0,-1)
        }else if (value === "%") {
            display.value = display.value / 100
        } else if (value === "="){

        }
})