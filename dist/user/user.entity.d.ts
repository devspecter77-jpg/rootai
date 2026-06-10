import { Image } from '../image/image.entity';
export declare class User {
    id: string;
    telegramId: string;
    username: string;
    firstName: string;
    lastName: string;
    imagesGenerated: number;
    createdAt: Date;
    updatedAt: Date;
    images: Image[];
}
