import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, TriangleAlert } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import LoadingSpinner from "./loading-spinner";
import type { GeneratedImage } from "@shared/schema";

const formSchema = z.object({
  prompt: z.string().min(1, "Please describe the image you want to generate"),
  style: z.string().min(1, "Please select a style"),
  size: z.string().min(1, "Please select a size"),
});

type FormData = z.infer<typeof formSchema>;

interface ImageGeneratorProps {
  onImageGenerated: (image: GeneratedImage) => void;
}

const quickPrompts = [
  "A futuristic city skyline at night",
  "Cute cat wearing sunglasses",
  "Abstract geometric patterns",
];

const styles = [
  { value: "realistic", label: "Realistic" },
  { value: "digital art", label: "Digital Art" },
  { value: "oil painting", label: "Oil Painting" },
  { value: "cartoon", label: "Cartoon" },
  { value: "abstract", label: "Abstract" },
];

const sizes = [
  { value: "1024x1024", label: "Square (1024×1024)" },
  { value: "1792x1024", label: "Landscape (1792×1024)" },
  { value: "1024x1792", label: "Portrait (1024×1792)" },
];

export default function ImageGenerator({ onImageGenerated }: ImageGeneratorProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: "",
      style: "",
      size: "",
    },
  });

  const generateImageMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await apiRequest("POST", "/api/generate-image", data);
      return response.json();
    },
    onSuccess: (image: GeneratedImage) => {
      onImageGenerated(image);
      queryClient.invalidateQueries({ queryKey: ["/api/recent-images"] });
      toast({
        title: "Image generated successfully!",
        description: "Your image is ready for download",
      });
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Generation failed",
        description: error.message || "Please try again with a different prompt",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    generateImageMutation.mutate(data);
  };

  const setQuickPrompt = (prompt: string) => {
    form.setValue("prompt", prompt);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Sparkles className="text-primary mr-3 w-5 h-5" />
            Generate Image
          </h3>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="prompt"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Describe your image</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        rows={4}
                        placeholder="A majestic dragon soaring over a mystical forest at sunset, digital art style..."
                        className="resize-none"
                        data-testid="input-prompt"
                      />
                    </FormControl>
                    <p className="text-xs text-gray-500">Be specific and descriptive for best results</p>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="style"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Style</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-style">
                            <SelectValue placeholder="Select style" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {styles.map((style) => (
                            <SelectItem key={style.value} value={style.value}>
                              {style.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="size"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Size</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-size">
                            <SelectValue placeholder="Select size" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {sizes.map((size) => (
                            <SelectItem key={size.value} value={size.value}>
                              {size.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                disabled={generateImageMutation.isPending}
                data-testid="button-generate"
              >
                {generateImageMutation.isPending ? (
                  <LoadingSpinner />
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Image
                  </>
                )}
              </Button>
            </form>
          </Form>

          {/* Loading State */}
          {generateImageMutation.isPending && (
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200" data-testid="loading-state">
              <div className="flex items-center space-x-3">
                <LoadingSpinner />
                <div>
                  <p className="text-sm font-medium text-blue-900">Generating your image...</p>
                  <p className="text-xs text-blue-600">This usually takes 10-30 seconds</p>
                </div>
              </div>
              <div className="mt-3 bg-blue-200 rounded-full h-2">
                <div className="bg-primary h-2 rounded-full pulse-animation" style={{ width: "60%" }}></div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Prompts */}
      <Card>
        <CardContent className="p-6">
          <h4 className="font-medium text-gray-900 mb-4">Quick Prompts</h4>
          <div className="space-y-2">
            {quickPrompts.map((prompt, index) => (
              <Button
                key={index}
                variant="ghost"
                className="w-full text-left justify-start p-3 h-auto bg-gray-50 hover:bg-gray-100 text-sm"
                onClick={() => setQuickPrompt(prompt)}
                data-testid={`button-quick-prompt-${index}`}
              >
                {prompt}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
