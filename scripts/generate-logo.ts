import { fal } from '@fal-ai/client';
import * as fs from 'fs';
import * as path from 'path';
import * as https from 'https';
import { config } from 'dotenv';

// Load environment variables
config({ path: '.env.local' });

// Configure fal.ai
fal.config({
  credentials: process.env.FAL_KEY,
});

async function downloadImage(url: string, filepath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filepath);
    https.get(url, (response) => {
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(filepath, () => {});
      reject(err);
    });
  });
}

async function generateLogo() {
  try {
    if (!process.env.FAL_KEY) {
      console.error('Error: FAL_KEY is not set in .env.local file');
      process.exit(1);
    }

    console.log('🎨 Generating Meow Financial logo with AI...');

    const prompt = `Professional logo for "Meow Financial" - a cute stylized cat head with dollar sign eyes or wearing glasses, financial theme, corporate, modern, clean design, purple and gold color scheme, vector style, high quality, white background`;

    console.log(`📝 Prompt: ${prompt}`);
    console.log('⏳ Generating image with FLUX Schnell model...');

    const result = await fal.subscribe('fal-ai/flux/schnell', {
      input: {
        prompt,
        image_size: 'square',
        num_images: 1,
      },
      logs: true,
      onQueueUpdate: (update) => {
        if (update.status === 'IN_PROGRESS') {
          console.log('⚙️  Generation in progress...');
        }
      },
    }) as any;

    console.log('✅ Image generated successfully!');
    console.log('Result structure:', JSON.stringify(result, null, 2));

    // Handle different response formats
    const images = result.data?.images || result.images || [];
    if (!images || images.length === 0) {
      throw new Error('No images returned from API');
    }

    console.log(`🔗 Image URL: ${images[0].url}`);

    // Create public directory if it doesn't exist
    const publicDir = path.join(process.cwd(), 'public');
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }

    // Download and save the image
    const logoPath = path.join(publicDir, 'meow-financial-logo.png');
    console.log(`💾 Downloading image to ${logoPath}...`);

    await downloadImage(images[0].url, logoPath);

    console.log('🎉 Logo saved successfully!');
    console.log(`📂 Location: ${logoPath}`);
    console.log(`🌐 Web URL: /meow-financial-logo.png`);
    console.log(`🔢 Seed: ${result.data?.seed || result.seed || 'N/A'}`);

    // Also create a few variants
    console.log('\n🎨 Generating variant with different style...');

    const variantPrompt = `Minimalist logo for "Meow Financial" - simple geometric cat silhouette, financial symbols, modern fintech aesthetic, purple gradient, professional, sleek design, transparent background suitable for logo`;

    const variantResult = await fal.subscribe('fal-ai/flux/schnell', {
      input: {
        prompt: variantPrompt,
        image_size: 'square',
        num_images: 1,
      },
      logs: true,
    }) as any;

    const variantImages = variantResult.data?.images || variantResult.images || [];
    if (variantImages && variantImages.length > 0) {
      const variantPath = path.join(publicDir, 'meow-financial-logo-variant.png');
      await downloadImage(variantImages[0].url, variantPath);

      console.log('✅ Variant logo saved!');
      console.log(`📂 Location: ${variantPath}`);
      console.log(`🌐 Web URL: /meow-financial-logo-variant.png`);
    }

  } catch (error: any) {
    console.error('❌ Error generating logo:', error.message);
    if (error.body) {
      console.error('Details:', JSON.stringify(error.body, null, 2));
    }
    process.exit(1);
  }
}

// Run the logo generation
generateLogo();
