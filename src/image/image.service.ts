import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Image } from './image.entity';
import { User } from '../user/user.entity';

@Injectable()
export class ImageService {
  constructor(
    @InjectRepository(Image)
    private imageRepository: Repository<Image>,
  ) {}

  async create(user: User, prompt: string): Promise<Image> {
    const image = this.imageRepository.create({
      prompt,
      user,
      status: 'pending',
    });
    return this.imageRepository.save(image);
  }

  async updateStatus(id: string, status: string, imageUrl?: string, errorMessage?: string): Promise<void> {
    await this.imageRepository.update(id, {
      status,
      imageUrl,
      errorMessage,
    });
  }

  async getUserImages(userId: string, limit: number = 10): Promise<Image[]> {
    return this.imageRepository.find({
      where: { user: { id: userId } },
      order: { createdAt: 'DESC' },
      take: limit,
    });
  }
}
