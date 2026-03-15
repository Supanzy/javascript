let title = document.getElementById("title")

setTimeout(() => {
    title.textContent = "Welcome to BOM"
} , 5000);


// alert(location.host)
let btn = document.getElementById("btn")

btn.onclick = () => {
    location.href = "http://127.0.0.1:5500/calculator.html"
}

// localStorage.setItem("name" , "Kevin")

// console.log(localStorage.getItem("name"))

// localStorage.removeItem("name")



