import { User } from '../user/user.entity';
export declare class Image {
    id: string;
    prompt: string;
    imageUrl: string;
    status: string;
    errorMessage: string;
    createdAt: Date;
    user: User;
}
