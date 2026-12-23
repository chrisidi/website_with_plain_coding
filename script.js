const button = document.getElementById("stupidButton");

const message = document.getElementById("message");

let eventCounts = Number(sessionStorage.getItem("eventCounts")) || 0;

button.addEventListener("click", function() {
    eventCounts++;
    sessionStorage.setItem("eventCounts", eventCounts);
    switch (eventCounts) {
    case 1:
        message.textContent = `WHY DID YOU DO THAT M8?!`;
        break;
    case 2:
        message.textContent = `STOP IT!`;
        break;
    case 3:
        message.textContent = `I SAID STOP IT!`;
        break;
    default:
        message.textContent = `F U! It is the ${eventCounts} time you clicked the button!`;
        break;
    }
});