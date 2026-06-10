import { Job } from 'bull';
import { AiService } from './ai.service';
import { ImageService } from '../image/image.service';
import { UserService } from '../user/user.service';
export declare class ImageProcessor {
    private aiService;
    private imageService;
    private userService;
    constructor(aiService: AiService, imageService: ImageService, userService: UserService);
    handleGeneration(job: Job): Promise<{
        success: boolean;
        imageId: any;
    }>;
}
