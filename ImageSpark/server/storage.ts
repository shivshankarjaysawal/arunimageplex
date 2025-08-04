import { type GeneratedImage, type InsertGeneratedImage } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getGeneratedImage(id: string): Promise<GeneratedImage | undefined>;
  getRecentGeneratedImages(limit?: number): Promise<GeneratedImage[]>;
  createGeneratedImage(image: InsertGeneratedImage): Promise<GeneratedImage>;
}

export class MemStorage implements IStorage {
  private generatedImages: Map<string, GeneratedImage>;

  constructor() {
    this.generatedImages = new Map();
  }

  async getGeneratedImage(id: string): Promise<GeneratedImage | undefined> {
    return this.generatedImages.get(id);
  }

  async getRecentGeneratedImages(limit: number = 10): Promise<GeneratedImage[]> {
    const images = Array.from(this.generatedImages.values())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit);
    return images;
  }

  async createGeneratedImage(insertImage: InsertGeneratedImage): Promise<GeneratedImage> {
    const id = randomUUID();
    const generatedImage: GeneratedImage = {
      ...insertImage,
      id,
      createdAt: new Date(),
    };
    this.generatedImages.set(id, generatedImage);
    return generatedImage;
  }
}

export const storage = new MemStorage();
