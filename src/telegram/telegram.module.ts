import { Module } from '@nestjs/common';
import { TelegramService } from './telegram.service';
import { AiModule } from '../ai/ai.module';
// import { UserModule } from '../user/user.module';
// import { ImageModule } from '../image/image.module';

@Module({
  imports: [AiModule],
  providers: [TelegramService],
})
export class TelegramModule {}
