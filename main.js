const colors = ["red", "yellow", "green", "blue", "black"];

const button = document.getElementById("changeBtn");
button.addEventListener("click", ()=> {
    const randomIndex = Math.floor(Math.random()* colors.length);

    document.body.style.backgroundColor = colors[randomIndex];
});