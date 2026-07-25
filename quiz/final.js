const video = document.getElementById("finalVideo");
const endingMessage = document.getElementById("endingMessage");

video.addEventListener("ended", () => {

    // Fade the video out
    video.style.opacity = "0";

    // Wait for the fade to finish
    setTimeout(() => {

        video.style.display = "none";

        endingMessage.style.display = "flex";

        // Small delay so the browser renders it before fading in
        setTimeout(() => {
            endingMessage.style.opacity = "1";
        }, 50);

    }, 1500);

});