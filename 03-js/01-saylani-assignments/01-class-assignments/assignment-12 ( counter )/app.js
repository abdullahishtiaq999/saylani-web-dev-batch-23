const counter = document.getElementById("counter");
const increaseCOunt = document.getElementById("increase");
const decreaseCOunt = document.getElementById("decrease");
const resetCount = document.getElementById("reset");

increaseCOunt.addEventListener("click" , () => {
    counter.textContent = +counter.textContent + 1
})

decreaseCOunt.addEventListener("click" , () => {
    counter.textContent = +counter.textContent - 1
})

resetCount.addEventListener("click" , () => {
    counter.textContent = 0
})