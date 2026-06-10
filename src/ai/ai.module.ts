import { Module } from '@nestjs/common';
// import { BullModule } from '@nestjs/bull';
import { AiService } from './ai.service';
// import { ImageProcessor } from './image.processor';
// import { ImageModule } from '../image/image.module';
// import { UserModule } from '../user/user.module';

@Module({
  imports: [
    // BullModule.registerQueue({
    //   name: 'image-generation',
    // }),
    // ImageModule,
    // UserModule,
  ],
  providers: [AiService],
  exports: [AiService],
})
export class AiModule {}
