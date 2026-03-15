let now = new Date()
console.log(now)

console.log(now.getFullYear())
console.log(now.getMonth() + 1)
console.log(now.getDate())
console.log(now.getDay())
console.log(now.getHours())


let formattedDate = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`
console.log(formattedDate)

let clock =  document.querySelector(".clock h1")

function showTime() {
    let time = new Date()
    const hours = time.getHours() .toString() .padStart(2, "0")
    const minutes = time.getMinutes() .toString() .padStart(2, "0")
    const seconds = time.getSeconds() .toString() .padStart(2, "0")

    clock.innerText = `${hours}: ${minutes} : ${seconds}`
}

setInterval(showTime, 1000);