const chatgptResponse = document.getElementById("chatgpt-response");
const geminiResponse = document.getElementById("gemini-response");
const grokResponse = document.getElementById("grok-response");
const searchInput = document.getElementById("search-input");
const askBtn = document.getElementById("ask-btn");
const agentsGrid = document.querySelector(".agents-grid");

askBtn.addEventListener("click", () => {
    const prompt = searchInput.value;
    if (prompt) {
        agentsGrid.classList.remove("is-hidden");
        chatgptapi(prompt);
        geminiapi(prompt);
        groqApi(prompt);
    }
});

function chatgptapi(prompt) {
    fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer YOUR_OPENAI_API_KEY",
        },
        body: JSON.stringify({
            model: "gpt-5-nano",
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ]
        })
    })
        .then(response => response.json())
        .then(data => {
            if (data.choices && data.choices[0]) {
                chatgptResponse.innerHTML = data.choices[0].message.content;
            } else {
                chatgptResponse.innerHTML = "Error: " + (data.error ? data.error.message : "Unknown error");
            }
        })
        .catch(error => {
            console.error(error);
            chatgptResponse.innerHTML = "Error fetching response.";
        });
}

function geminiapi(prompt) {
    const apiKey = "YOUR_GEMINI_API_KEY";
    fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            contents: [{
                parts: [{
                    text: prompt
                }]
            }]
        })
    })
        .then(response => response.json())
        .then(data => {
            if (data.candidates && data.candidates[0]) {
                geminiResponse.innerHTML = data.candidates[0].content.parts[0].text;
            } else {
                geminiResponse.innerHTML = "Error: " + (data.error ? data.error.message : "Unknown error");
            }
        })
        .catch(error => {
            console.error(error);
            geminiResponse.innerHTML = "Error fetching response.";
        });
}

async function groqApi(prompt) {
    try {
        const response = await fetch(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer YOUR_GROQ_API_KEY"
                },
                body: JSON.stringify({
                    model: "llama-3.3-70b-versatile",
                    messages: [
                        { role: "user", content: prompt }
                    ]
                })
            }
        );

        if (!response.ok) {
            const errText = await response.text();
            console.error("Groq API error:", errText);
            grokResponse.textContent = `Groq request failed: ${errText}`;
            return;
        }

        const data = await response.json();
        console.log("Groq raw response:", data);

        grokResponse.textContent =
            data?.choices?.[0]?.message?.content || "No response from Groq";

    } catch (error) {
        console.error("Network error:", error);
        grokResponse.textContent = "Error fetching response.";
    }
}

