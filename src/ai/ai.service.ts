import { Injectable } from '@nestjs/common';
// import { InjectQueue } from '@nestjs/bull';
// import { Queue } from 'bull';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import * as dns from 'dns';

// Set DNS resolver to use Google DNS
dns.setServers(['8.8.8.8', '8.8.4.4']);

@Injectable()
export class AiService {
  private readonly apiKey: string;
  // Using Hugging Face with smaller, faster model
  private readonly apiUrl = 'https://api-inference.huggingface.co/models/runwayml/stable-diffusion-v1-5';

  constructor(
    private configService: ConfigService,
  ) {
    this.apiKey = this.configService.get<string>('HUGGINGFACE_API_KEY');
  }

  async generateImage(prompt: string): Promise<Buffer> {
    try {
      console.log('🎨 Generating image for prompt:', prompt);
      console.log('🔑 Using API key:', this.apiKey ? 'Present' : 'Missing');
      
      const response = await axios.post(
        this.apiUrl,
        { 
          inputs: prompt,
          options: { wait_for_model: true }
        },
        {
          headers: {
            Authorization: `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
          },
          responseType: 'arraybuffer',
          timeout: 120000, // 2 minutes
        }
      );

      console.log('✅ Image generated successfully');
      return Buffer.from(response.data);
    } catch (error) {
      console.error('❌ AI generation error:', error.message);
      if (error.response) {
        console.error('Status:', error.response.status);
        console.error('Data:', error.response.data?.toString());
      }
      throw new Error('Rasm yaratishda xatolik. Iltimos qayta urinib ko\'ring.');
    }
  }
}
