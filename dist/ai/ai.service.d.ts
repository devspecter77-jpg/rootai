import { ConfigService } from '@nestjs/config';
export declare class AiService {
    private configService;
    private readonly apiKey;
    private readonly apis;
    constructor(configService: ConfigService);
    generateImage(prompt: string): Promise<Buffer>;
}
