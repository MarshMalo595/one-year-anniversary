const agree = document.getElementById("agree");
const disagree = document.getElementById("disagree");
const message = document.getElementById("message");
const music = document.getElementById("music");

let rejected = false;

disagree.addEventListener("click", () => {

    if (!rejected) {

        message.innerHTML = "⏳ Processing request...";

        setTimeout(() => {

            message.innerHTML =
                "❌ Request Denied.<br><br>" +
                "Reason: Management has determined this decision is incorrect.";

            disagree.textContent = "❤️ Fine... I Agree";

            rejected = true;

        }, 1500);

    } else {

        agree.click();

    }

});

agree.addEventListener("click", () => {

    music.currentTime = 0;
    music.play();

    message.innerHTML =
        "✅ Contract Successfully Renewed!<br><br>" +
        "Valid until July 29, 2027 ❤️";

    agree.disabled = true;
    disagree.disabled = true;

});

