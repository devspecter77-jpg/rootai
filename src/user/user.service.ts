import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async findOrCreate(telegramId: string, userData: Partial<User>): Promise<User> {
    let user = await this.userRepository.findOne({ where: { telegramId } });
    
    if (!user) {
      user = this.userRepository.create({
        telegramId,
        ...userData,
      });
      await this.userRepository.save(user);
    }
    
    return user;
  }

  async incrementImageCount(userId: string): Promise<void> {
    await this.userRepository.increment({ id: userId }, 'imagesGenerated', 1);
  }

  async getStats(userId: string): Promise<User> {
    return this.userRepository.findOne({ 
      where: { id: userId },
      relations: ['images'],
    });
  }
}
