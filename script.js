async function sendMessage() {
    const input = document.getElementById("userInput");
    const chatbox = document.getElementById("chatbox");

    const userMessage = input.value;
    if (!userMessage) return;

    chatbox.innerHTML += `<div class="message user-msg">${userMessage}</div>`;
    chatbox.scrollTop = chatbox.scrollHeight;

    input.value = "";

    chatbox.innerHTML += `<div class="message bot-msg" id="typing">Tajah is thinking...</div>`;
    chatbox.scrollTop = chatbox.scrollHeight;

    const OPENAI_API_KEY = "sk-abc...def";

    try {
        const response = await fetch(
            "https://api.openai.com/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${OPENAI_API_KEY}`
                },
                body: JSON.stringify({
                    model: "gpt-4o-mini",
                    messages: [
                        { role: "system", content: "You are Tajah, a futuristic gold & green AI assistant."},
                        { role: "user", content: userMessage }
                    ]
                })
            }
        );

        const data = await response.json();

        document.getElementById("typing").remove();
        chatbox.innerHTML += `<div class="message bot-msg">${data.choices[0].message.content}</div>`;
        chatbox.scrollTop = chatbox.scrollHeight;

    } catch (error) {
        document.getElementById("typing").innerHTML = "Error: Invalid API key or network issue.";
        console.error(error);
    }
}
