import { Injectable } from '@nestjs/common';
// import { InjectQueue } from '@nestjs/bull';
// import { Queue } from 'bull';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import * as dns from 'dns';

// Set DNS resolver to use Google DNS
dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);

@Injectable()
export class AiService {
  private readonly apiKey: string;
  // Using multiple fallback APIs
  private readonly apis = [
    {
      name: 'Hugging Face',
      url: 'https://api-inference.huggingface.co/models/runwayml/stable-diffusion-v1-5',
      method: 'POST',
      headers: (key: string) => ({
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      }),
      body: (prompt: string) => ({ inputs: prompt, options: { wait_for_model: true } }),
    },
    {
      name: 'Segmind',
      url: 'https://api.segmind.com/v1/sd1.5-txt2img',
      method: 'POST',
      headers: () => ({
        'Content-Type': 'application/json',
      }),
      body: (prompt: string) => ({
        prompt,
        negative_prompt: 'bad quality, blurry',
        samples: 1,
        scheduler: 'UniPC',
        num_inference_steps: 20,
        guidance_scale: 7.5,
        seed: Math.floor(Math.random() * 1000000),
        img_width: 512,
        img_height: 512,
        base64: false,
      }),
    },
    {
      name: 'Prodia',
      url: 'https://api.prodia.com/generate',
      method: 'POST',
      headers: () => ({
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0',
      }),
      body: (prompt: string) => ({
        prompt,
        model: 'dreamshaper_8.safetensors [879db523c3]',
      }),
    },
    {
      name: 'DALL-E Mini Clone',
      url: 'https://backend.craiyon.com/generate',
      method: 'POST',
      headers: () => ({ 'Content-Type': 'application/json' }),
      body: (prompt: string) => ({ prompt }),
      parseResponse: (data: any) => {
        // Returns base64 images
        if (data.images && data.images[0]) {
          return Buffer.from(data.images[0], 'base64');
        }
        throw new Error('No image returned');
      }
    }
  ];

  constructor(
    private configService: ConfigService,
  ) {
    this.apiKey = this.configService.get<string>('HUGGINGFACE_API_KEY');
  }

  async generateImage(prompt: string): Promise<Buffer> {
    console.log('🎨 Generating image for prompt:', prompt);
    console.log('🔑 Using API key:', this.apiKey ? 'Present' : 'Missing');

    // Try each API in sequence
    for (const api of this.apis) {
      try {
        console.log(`🔄 Trying ${api.name}...`);
        
        const config: any = {
          method: api.method,
          url: api.url,
          headers: api.headers(this.apiKey),
          data: api.body(prompt),
          timeout: 120000,
          responseType: api.parseResponse ? 'json' : 'arraybuffer',
        };

        const response = await axios(config);
        
        let imageBuffer: Buffer;
        if (api.parseResponse) {
          imageBuffer = api.parseResponse(response.data);
        } else {
          imageBuffer = Buffer.from(response.data);
        }

        console.log(`✅ Image generated successfully with ${api.name}`);
        return imageBuffer;
      } catch (error) {
        console.error(`❌ ${api.name} failed:`, error.message);
        if (error.response) {
          console.error('Status:', error.response.status);
        }
        // Continue to next API
      }
    }

    // All APIs failed
    throw new Error('Hamma AI xizmatlari ishlamadi. Iltimos keyinroq urinib ko\'ring.');
  }
}
