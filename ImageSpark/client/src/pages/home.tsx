import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Download, Share, Heart, Bolt, Palette, ArrowRight, WandSparkles, User, Grid3x3, CheckIcon, TriangleAlert } from "lucide-react";
import ImageGenerator from "@/components/image-generator";
import ImageGallery from "@/components/image-gallery";
import { useQuery } from "@tanstack/react-query";
import type { GeneratedImage } from "@shared/schema";

export default function Home() {
  const [currentImage, setCurrentImage] = useState<GeneratedImage | null>(null);

  const { data: recentImages = [] } = useQuery<GeneratedImage[]>({
    queryKey: ["/api/recent-images"],
    queryFn: async () => {
      const response = await fetch("/api/recent-images?limit=6");
      if (!response.ok) throw new Error("Failed to fetch recent images");
      return response.json();
    },
  });

  const handleImageGenerated = (image: GeneratedImage) => {
    setCurrentImage(image);
  };

  const downloadImage = async (imageUrl: string, filename: string) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Failed to download image:', error);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center">
                <WandSparkles className="text-white w-4 h-4" />
              </div>
              <h1 className="text-xl font-semibold text-gray-900">AI Image Studio</h1>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Gallery</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">History</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Help</a>
              <Button className="bg-primary text-white hover:bg-primary/90">
                <User className="w-4 h-4 mr-2" />
                Account
              </Button>
            </nav>
            <Button variant="ghost" size="sm" className="md:hidden p-2">
              <Grid3x3 className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Create Stunning Images with{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              AI WandSparkles
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Transform your ideas into beautiful artwork using the power of artificial intelligence. 
            Simply describe what you want, and watch as AI brings your vision to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Image Generation Form */}
          <div className="lg:col-span-1">
            <ImageGenerator onImageGenerated={handleImageGenerated} />
          </div>

          {/* Generated Image Display */}
          <div className="lg:col-span-2">
            {/* Current Generation Result */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-gray-900">Generated Image</h3>
                  {currentImage && (
                    <div className="flex space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => downloadImage(currentImage.imageUrl, `ai-image-${currentImage.id}.png`)}
                        data-testid="button-download"
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" data-testid="button-share">
                        <Share className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" data-testid="button-save">
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>

                <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                  {currentImage ? (
                    <img
                      src={currentImage.imageUrl}
                      alt={`Generated AI image: ${currentImage.prompt}`}
                      className="w-full h-full object-cover image-hover-effect"
                      data-testid="img-generated"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <div className="text-center">
                        <Sparkles className="w-12 h-12 mx-auto mb-4" />
                        <p>Your generated image will appear here</p>
                      </div>
                    </div>
                  )}
                </div>

                {currentImage && (
                  <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Prompt:</strong> <span data-testid="text-prompt">{currentImage.prompt}</span>
                    </p>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span data-testid="text-generation-time">Generated in {currentImage.generationTime}s</span>
                      <span data-testid="text-image-details">{currentImage.size} • {currentImage.style}</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Image Gallery */}
            <ImageGallery images={recentImages} onImageSelect={setCurrentImage} />
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-16 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Powerful AI Features</h3>
            <p className="text-lg text-gray-600">Everything you need to create amazing images</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <Bolt className="text-white w-6 h-6" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Lightning Fast</h4>
              <p className="text-gray-600">Generate high-quality images in seconds with our optimized AI models</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <Palette className="text-white w-6 h-6" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Multiple Styles</h4>
              <p className="text-gray-600">Choose from various artistic styles to match your creative vision</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <Download className="text-white w-6 h-6" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">High Resolution</h4>
              <p className="text-gray-600">Download your creations in high resolution for any use case</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center">
                  <WandSparkles className="text-white w-4 h-4" />
                </div>
                <h2 className="text-xl font-semibold text-gray-900">AI Image Studio</h2>
              </div>
              <p className="text-gray-600 mb-4">
                Create stunning images with the power of artificial intelligence. Transform your ideas into beautiful artwork in seconds.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Product</h3>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Features</a></li>
                <li><a href="#" className="hover:text-gray-900">Pricing</a></li>
                <li><a href="#" className="hover:text-gray-900">API</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Support</h3>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Help Center</a></li>
                <li><a href="#" className="hover:text-gray-900">Contact</a></li>
                <li><a href="#" className="hover:text-gray-900">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-gray-600">
            <p>&copy; 2024 AI Image Studio. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
