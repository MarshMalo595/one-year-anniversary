console.log("Hello from JavaScript!");

const title = document.getElementById("title");
const message = document.getElementById("message");
const text = "If you're reading this, you've made it to the beginning of our adventure.";

let clicks = 0;

setTimeout(() => {
    title.style.opacity = "1";
 setTimeout(() => {
    for (let i = 0; i < text.length; i++) {
        setTimeout(() => {
            message.textContent += text[i];
            
        }, i * 75);
        setTimeout(() => {
 cursor.style.animation = "none";
    cursor.style.opacity = "0";
    beginButton.style.opacity = "1";

}, (text.length * 75) + 150);
}}, 1800);

}, 1000);

const stars = document.getElementById("stars");

for (let i = 0; i < 100; i++) {

    const star = document.createElement("span");

    star.classList.add("star");

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 2 + "s";
    star.style.animationDuration = Math.random() * 3 + 2 + "s";

    stars.appendChild(star);

}

const cursor = document.getElementById("cursor");

const beginButton = document.getElementById("beginButton");
beginButton.addEventListener("click", () => {

    clicks++;

    if (clicks < 10) {

        beginButton.style.position = "fixed";

      const randomX = Math.random() * 80;
      const randomY = Math.random() * 80;

        beginButton.style.left = randomX + "%";
        beginButton.style.top = randomY + "%";
    }

    else if (clicks === 10) {

        beginButton.style.position = "";
        beginButton.style.left = "";
        beginButton.style.top = "";


     
    }

    else {

        window.location.href = "../reel/index.html";

    }

});