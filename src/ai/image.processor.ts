import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';
import { AiService } from './ai.service';
import { ImageService } from '../image/image.service';
import { UserService } from '../user/user.service';

@Processor('image-generation')
export class ImageProcessor {
  constructor(
    private aiService: AiService,
    private imageService: ImageService,
    private userService: UserService,
  ) {}

  @Process('generate')
  async handleGeneration(job: Job) {
    const { imageId, prompt, userId } = job.data;

    try {
      // Update status to processing
      await this.imageService.updateStatus(imageId, 'processing');

      // Generate image
      const imageBuffer = await this.aiService.generateImage(prompt);

      // In production, upload to cloud storage (S3, etc.)
      // For now, we'll store as base64 or save locally
      const base64Image = `data:image/png;base64,${imageBuffer.toString('base64')}`;

      // Update image with result
      await this.imageService.updateStatus(imageId, 'completed', base64Image);

      // Increment user's image count
      await this.userService.incrementImageCount(userId);

      return { success: true, imageId };
    } catch (error) {
      console.error('Image generation failed:', error);
      await this.imageService.updateStatus(imageId, 'failed', null, error.message);
      throw error;
    }
  }
}
