// 1. Select the elements from our HTML
const generateBtn = document.getElementById("generate-btn");
const promptInput = document.getElementById("user-prompt");
const statusText = document.getElementById("status-text");
const generatedImage = document.getElementById("generated-image");

// 2. Add your Hugging Face API Token here
#const authToken = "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"; 

// 3. Create the function to call the AI API
async function queryAI(data) {
    statusText.innerText = "AI is drawing... please wait (this can take 30 seconds)";
    
    const response = await fetch(
        "https://api-inference.huggingface.co/models/runwayml/stable-diffusion-v1-5",
        {
            headers: { Authorization: `Bearer ${authToken}` },
            method: "POST",
            body: JSON.stringify(data),
        }
    );

    // If the model is still loading, it might return an error initially
    if (!response.ok) {
        throw new Error("The AI is still warming up. Please try again in a few seconds.");
    }

    const result = await response.blob();
    return result;
}

// 4. Handle the button click
generateBtn.addEventListener("click", async () => {
    const userInput = promptInput.value;

    if (!userInput) {
        alert("Please type something first!");
        return;
    }

    try {
        // Clear previous image and show loading state
        generatedImage.style.display = "none";
        generateBtn.disabled = true;

        const responseBlob = await queryAI({ "inputs": userInput });
        
        // Convert the raw data (blob) into a URL the browser can show
        const imageUrl = URL.createObjectURL(responseBlob);
        
        // Show the image
        generatedImage.src = imageUrl;
        generatedImage.style.display = "block";
        statusText.innerText = "Done!";

    } catch (error) {
        statusText.innerText = "Error: " + error.message;
    } finally {
        generateBtn.disabled = false;
    }
});