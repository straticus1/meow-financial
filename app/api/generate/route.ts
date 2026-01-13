import { NextRequest, NextResponse } from 'next/server';
import { fal } from '@fal-ai/client';

// Configure fal.ai with API key
fal.config({
  credentials: process.env.FAL_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt, imageSize = 'square', numImages = 1, style = '' } = body;

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    if (!process.env.FAL_KEY) {
      return NextResponse.json(
        { error: 'FAL_KEY is not configured. Please add it to your .env.local file.' },
        { status: 500 }
      );
    }

    // Enhance the prompt with pet/NFT context
    const enhancedPrompt = style
      ? `${prompt}, ${style}, high quality, detailed, professional artwork`
      : `${prompt}, high quality, detailed, professional artwork`;

    // Map image sizes to dimensions
    const sizeMap = {
      square: { width: 512, height: 512 },
      portrait: { width: 512, height: 768 },
      landscape: { width: 768, height: 512 },
    };

    const dimensions = sizeMap[imageSize as keyof typeof sizeMap] || sizeMap.square;

    // Call FAL AI to generate image using FLUX model
    const result = await fal.subscribe('fal-ai/flux/schnell', {
      input: {
        prompt: enhancedPrompt,
        image_size: imageSize,
        num_images: numImages,
      },
      logs: true,
      onQueueUpdate: (update) => {
        if (update.status === 'IN_PROGRESS') {
          console.log('Generation in progress...');
        }
      },
    }) as any;

    // Handle fal.ai response format
    const images = result.data?.images || result.images || [];
    const seed = result.data?.seed || result.seed;

    // Return the generated images
    return NextResponse.json({
      images: images.map((img: any) => ({
        url: img.url,
        width: img.width || dimensions.width,
        height: img.height || dimensions.height,
        content_type: img.content_type || 'image/jpeg',
      })),
      prompt: enhancedPrompt,
      seed,
    });

  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate image' },
      { status: 500 }
    );
  }
}
