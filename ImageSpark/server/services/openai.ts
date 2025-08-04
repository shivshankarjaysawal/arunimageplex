import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
// For image generation, we use dall-e-3 which is the latest DALL-E model

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || "sk-default-demo-key-for-testing"
});

export async function generateImage(prompt: string): Promise<{ url: string }> {
  // Check if we have a real API key
  const hasRealApiKey = process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.startsWith("sk-");
  
  if (!hasRealApiKey) {
    // For demo purposes, return a placeholder image
    console.log("Using demo mode - no real OpenAI API key provided");
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Return a demo image URL - using picsum for random placeholder images
    const imageId = Math.floor(Math.random() * 1000) + 1;
    return { 
      url: `https://picsum.photos/1024/1024?random=${imageId}&blur=1`
    };
  }

  try {
    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt: prompt,
      n: 1,
      size: "1024x1024",
      quality: "standard",
    });

    if (!response.data || response.data.length === 0) {
      throw new Error("No image was generated");
    }

    const imageUrl = response.data[0].url;
    if (!imageUrl) {
      throw new Error("Generated image URL is missing");
    }

    return { url: imageUrl };
  } catch (error) {
    console.error("OpenAI image generation error:", error);
    
    if (error instanceof Error) {
      // Handle specific OpenAI API errors
      if (error.message.includes("content_policy_violation")) {
        throw new Error("Image prompt violates content policy. Please try a different description.");
      }
      if (error.message.includes("rate_limit_exceeded")) {
        throw new Error("Rate limit exceeded. Please try again in a moment.");
      }
      if (error.message.includes("insufficient_quota")) {
        throw new Error("API quota exceeded. Please check your OpenAI account.");
      }
      if (error.message.includes("invalid_api_key")) {
        throw new Error("Invalid API key. Please check your OpenAI configuration.");
      }
      
      throw new Error(`Image generation failed: ${error.message}`);
    }
    
    throw new Error("An unexpected error occurred during image generation");
  }
}
