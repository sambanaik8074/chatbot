function sendMessage() {
    let userInput = document.getElementById("user-input");
    let message = userInput.value.trim();
    
    if (message === "") return;

    displayMessage(message, "user");
    userInput.value = "";

    setTimeout(() => {
        let botReply = getBotResponse(message);
        displayMessage(botReply, "bot");
    }, 500);
}

function displayMessage(message, sender) {
    let chatBox = document.getElementById("chat-box");
    let msgDiv = document.createElement("div");
    msgDiv.classList.add("message");

    if (sender === "user") {
        msgDiv.classList.add("user-message");
    } else {
        msgDiv.classList.add("bot-message");
    }

    msgDiv.innerText = message;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotResponse(input) {
    input = input.toLowerCase();

    if (input.includes("hello") || input.includes("hi")) {
        return "Hello! How can I help you?";
    } else if (input.includes("how are you")) {
        return "I'm just a bot, but I'm doing great! 😄";
    } else if (input.includes("bye")) {
        return "Goodbye! Have a great day!";
    } else {
        return "Sorry, I don't understand that.";
    }
}
