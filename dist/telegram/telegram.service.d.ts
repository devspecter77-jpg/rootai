import { OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AiService } from '../ai/ai.service';
export declare class TelegramService implements OnModuleInit {
    private configService;
    private aiService;
    private bot;
    constructor(configService: ConfigService, aiService: AiService);
    onModuleInit(): Promise<void>;
    private setupCommands;
}
