
const promptBox = document.getElementById("promptBox");
const submitButton = document.getElementById("submitButton");
const statusText = document.getElementById("statusText");

submitButton.addEventListener("click", async () => {
    const prompt = promptBox.value.trim();

    if (!prompt) {
        statusText.textContent = "Type something first.";
        return;
    }

    statusText.textContent = "Sending...";

    try {
        const response = await fetch("/api/submit_prompt", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                prompt: prompt
            })
        });

        const data = await response.json();

        if (data.ok) {
            statusText.textContent = "Saved.";
            promptBox.value = "";
        } else {
            statusText.textContent = "Error: " + data.error;
        }
    } catch (error) {
        console.error(error);
        statusText.textContent = "Failed to send.";
    }
});