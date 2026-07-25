const video = document.getElementById("finalVideo");
const endingMessage = document.getElementById("endingMessage");
const nextButton = document.getElementById("nextButton");

video.addEventListener("ended", () => {

    // Fade out the video
    video.style.opacity = "0";

    setTimeout(() => {

        // Hide the video
        video.style.display = "none";

        // Show the ending message
        endingMessage.style.display = "flex";

        // Allow interaction with the message
        endingMessage.style.pointerEvents = "auto";

        // Small delay so the browser paints it first
        setTimeout(() => {

            endingMessage.style.opacity = "1";

        }, 50);

    }, 1500);

});

nextButton.addEventListener("click", () => {

    window.location.href = "../renewal/index.html";

});