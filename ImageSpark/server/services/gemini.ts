import * as fs from "fs";
import { GoogleGenAI, Modality } from "@google/genai";

// DON'T DELETE THIS COMMENT
// Follow these instructions when using this blueprint:
// - Note that the newest Gemini model series is "gemini-2.5-flash" or gemini-2.5-pro"
//   - do not change this unless explicitly requested by the user

// This API key is from Gemini Developer API Key, not vertex AI API Key
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "AIzaSyCuHrK79Mlt_pKSSfSBTUHW65P-FbyKQ6Q" });

export async function generateImage(
    prompt: string,
    imagePath: string,
): Promise<void> {
    try {
        // IMPORTANT: only this gemini model supports image generation
        const response = await ai.models.generateContent({
            model: "gemini-2.0-flash-preview-image-generation",
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            config: {
                responseModalities: [Modality.TEXT, Modality.IMAGE],
            },
        });

        const candidates = response.candidates;
        if (!candidates || candidates.length === 0) {
            throw new Error("No image was generated");
        }

        const content = candidates[0].content;
        if (!content || !content.parts) {
            throw new Error("No content parts in response");
        }

        for (const part of content.parts) {
            if (part.text) {
                console.log(part.text);
            } else if (part.inlineData && part.inlineData.data) {
                const imageData = Buffer.from(part.inlineData.data, "base64");
                fs.writeFileSync(imagePath, imageData);
                console.log(`Image saved as ${imagePath}`);
                return;
            }
        }
        
        throw new Error("No image data found in response");
    } catch (error) {
        console.error("Gemini image generation error:", error);
        throw new Error(`Failed to generate image: ${error}`);
    }
}

export async function generateImageUrl(prompt: string): Promise<{ url: string }> {
    try {
        // Create a unique filename
        const timestamp = Date.now();
        const filename = `generated-image-${timestamp}.png`;
        const imagePath = `./public/images/${filename}`;
        
        // Ensure the directory exists
        if (!fs.existsSync('./public/images')) {
            fs.mkdirSync('./public/images', { recursive: true });
        }
        
        // Generate the image
        await generateImage(prompt, imagePath);
        
        // Return the URL path to the generated image
        return { url: `/images/${filename}` };
    } catch (error) {
        console.error("Image generation failed:", error);
        throw error;
    }
}