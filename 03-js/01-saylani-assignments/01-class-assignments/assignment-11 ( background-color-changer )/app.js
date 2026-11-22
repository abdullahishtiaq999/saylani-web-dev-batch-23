const buttons = document.querySelectorAll("[data-color]");
const colorName = document.getElementById("colorName");
const resetButton = document.getElementById("reset");


buttons.forEach((btn) => {
    btn.addEventListener("click", () => {

        const color = btn.dataset.color;

        document.body.style.backgroundColor = color;

        colorName.textContent = color;

    })
})


resetButton.addEventListener("click" , () => {

    document.body.style.backgroundColor = "white";
    
    colorName.textContent = "white";
})