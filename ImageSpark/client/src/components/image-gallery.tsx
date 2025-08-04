import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, ZoomIn } from "lucide-react";
import type { GeneratedImage } from "@shared/schema";

interface ImageGalleryProps {
  images: GeneratedImage[];
  onImageSelect: (image: GeneratedImage) => void;
}

export default function ImageGallery({ images, onImageSelect }: ImageGalleryProps) {
  if (images.length === 0) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">Recent Generations</h3>
          </div>
          <div className="text-center py-12 text-gray-500">
            <p>No images generated yet. Create your first image above!</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">Recent Generations</h3>
          <Button variant="link" className="text-primary hover:text-indigo-700 p-0">
            View All <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image) => (
            <div
              key={image.id}
              className="relative group cursor-pointer"
              onClick={() => onImageSelect(image)}
              data-testid={`card-image-${image.id}`}
            >
              <img
                src={image.imageUrl}
                alt={`AI generated: ${image.prompt}`}
                className="w-full aspect-square object-cover rounded-lg image-hover-effect"
                data-testid={`img-gallery-${image.id}`}
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 rounded-lg flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    size="sm"
                    className="bg-white text-gray-900 shadow-lg hover:shadow-xl"
                    data-testid={`button-expand-${image.id}`}
                  >
                    <ZoomIn className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
