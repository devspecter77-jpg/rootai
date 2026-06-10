import { Repository } from 'typeorm';
import { User } from './user.entity';
export declare class UserService {
    private userRepository;
    constructor(userRepository: Repository<User>);
    findOrCreate(telegramId: string, userData: Partial<User>): Promise<User>;
    incrementImageCount(userId: string): Promise<void>;
    getStats(userId: string): Promise<User>;
}
