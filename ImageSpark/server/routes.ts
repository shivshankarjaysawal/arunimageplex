import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertGeneratedImageSchema } from "@shared/schema";
import { generateImageUrl } from "./services/gemini";
import { z } from "zod";

const generateImageRequestSchema = z.object({
  prompt: z.string().min(1, "Prompt is required"),
  style: z.string().min(1, "Style is required"),
  size: z.string().min(1, "Size is required"),
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Generate image endpoint
  app.post("/api/generate-image", async (req, res) => {
    try {
      const startTime = Date.now();
      
      // Validate request
      const { prompt, style, size } = generateImageRequestSchema.parse(req.body);
      
      // Generate image using Gemini
      const result = await generateImageUrl(`${prompt}, ${style} style`);
      
      const generationTime = Math.round((Date.now() - startTime) / 1000);
      
      // Save to storage
      const imageData = insertGeneratedImageSchema.parse({
        prompt,
        style,
        size,
        imageUrl: result.url,
        generationTime,
      });
      
      const savedImage = await storage.createGeneratedImage(imageData);
      
      res.json(savedImage);
    } catch (error) {
      console.error("Image generation error:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to generate image" 
      });
    }
  });

  // Get recent images
  app.get("/api/recent-images", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const images = await storage.getRecentGeneratedImages(limit);
      res.json(images);
    } catch (error) {
      console.error("Failed to fetch recent images:", error);
      res.status(500).json({ message: "Failed to fetch recent images" });
    }
  });

  // Get single image
  app.get("/api/images/:id", async (req, res) => {
    try {
      const image = await storage.getGeneratedImage(req.params.id);
      if (!image) {
        return res.status(404).json({ message: "Image not found" });
      }
      res.json(image);
    } catch (error) {
      console.error("Failed to fetch image:", error);
      res.status(500).json({ message: "Failed to fetch image" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
