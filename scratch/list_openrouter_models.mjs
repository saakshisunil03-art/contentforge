import fs from 'fs';

async function listModels() {
  const env = fs.readFileSync('.env.local', 'utf8');
  const apiKey = env.match(/OPENROUTER_API_KEY=(.*)/)?.[1]?.trim();
  
  if (!apiKey) {
    console.error("No OPENROUTER_API_KEY found in .env.local");
    return;
  }

  console.log("Using API Key starting with:", apiKey.substring(0, 10));
  
  try {
    const response = await fetch("https://openrouter.ai/api/v1/models", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
      }
    });
    const data = await response.json();
    
    if (!data.data) {
        console.error("Unexpected response:", data);
        return;
    }

    // Filter for free models
    const freeModels = data.data.filter(m => m.id.includes(":free"));
    console.log("Available FREE models:");
    freeModels.slice(0, 15).forEach(m => console.log(`- ${m.id}`));
    
    if (freeModels.length === 0) {
      console.log("No :free models found. Top 5 available models:");
      data.data.slice(0, 5).forEach(m => console.log(`- ${m.id}`));
    }
  } catch (error) {
    console.error("Error:", error);
  }
}

listModels();
