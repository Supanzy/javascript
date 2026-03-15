let heading = document.getElementById("heading");
console.log(heading);
heading.style.color = "blue"

let p = document.getElementsByClassName("description")
console.log(p)
// p[0].style.backgroundColor = "red"

for (para of p) {
    para.style.fontSize = "3rem"
}
Array.from(p).forEach(para => {
    para.style.backgroundColor = "green"
})

let li = document.getElementsByTagName("li")
console.log(li)

Array.from(li).forEach(list => {
    list.style.listStyle = "none";
    list.style.backgroundColor = "yellow";
})

let head = document.querySelectorAll("#heading");
console.log(head);

head.forEach(h =>{
    h.style.fontSize = "4rem"
})