// FAL AI types for future integration
export type ImageGenerationOptions = {
  prompt: string;
  imageSize?: 'square' | 'portrait' | 'landscape';
  numImages?: number;
  style?: string;
};

export type ImageGenerationResult = {
  images: Array<{
    url: string;
    width: number;
    height: number;
    content_type: string;
  }>;
  prompt: string;
  seed?: number;
};
