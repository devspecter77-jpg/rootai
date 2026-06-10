import { Repository } from 'typeorm';
import { Image } from './image.entity';
import { User } from '../user/user.entity';
export declare class ImageService {
    private imageRepository;
    constructor(imageRepository: Repository<Image>);
    create(user: User, prompt: string): Promise<Image>;
    updateStatus(id: string, status: string, imageUrl?: string, errorMessage?: string): Promise<void>;
    getUserImages(userId: string, limit?: number): Promise<Image[]>;
}
