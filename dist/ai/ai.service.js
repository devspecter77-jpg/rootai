"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const axios_1 = require("axios");
const dns = require("dns");
dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
let AiService = class AiService {
    constructor(configService) {
        this.configService = configService;
        this.apis = [
            {
                name: 'Hugging Face',
                url: 'https://api-inference.huggingface.co/models/runwayml/stable-diffusion-v1-5',
                method: 'POST',
                headers: (key) => ({
                    Authorization: `Bearer ${key}`,
                    'Content-Type': 'application/json',
                }),
                body: (prompt) => ({ inputs: prompt, options: { wait_for_model: true } }),
            },
            {
                name: 'DALL-E Mini Clone',
                url: 'https://backend.craiyon.com/generate',
                method: 'POST',
                headers: () => ({ 'Content-Type': 'application/json' }),
                body: (prompt) => ({ prompt }),
                parseResponse: (data) => {
                    if (data.images && data.images[0]) {
                        return Buffer.from(data.images[0], 'base64');
                    }
                    throw new Error('No image returned');
                }
            }
        ];
        this.apiKey = this.configService.get('HUGGINGFACE_API_KEY');
    }
    async generateImage(prompt) {
        console.log('🎨 Generating image for prompt:', prompt);
        console.log('🔑 Using API key:', this.apiKey ? 'Present' : 'Missing');
        for (const api of this.apis) {
            try {
                console.log(`🔄 Trying ${api.name}...`);
                const config = {
                    method: api.method,
                    url: api.url,
                    headers: api.headers(this.apiKey),
                    data: api.body(prompt),
                    timeout: 120000,
                    responseType: api.parseResponse ? 'json' : 'arraybuffer',
                };
                const response = await (0, axios_1.default)(config);
                let imageBuffer;
                if (api.parseResponse) {
                    imageBuffer = api.parseResponse(response.data);
                }
                else {
                    imageBuffer = Buffer.from(response.data);
                }
                console.log(`✅ Image generated successfully with ${api.name}`);
                return imageBuffer;
            }
            catch (error) {
                console.error(`❌ ${api.name} failed:`, error.message);
                if (error.response) {
                    console.error('Status:', error.response.status);
                }
            }
        }
        throw new Error('Hamma AI xizmatlari ishlamadi. Iltimos keyinroq urinib ko\'ring.');
    }
};
exports.AiService = AiService;
exports.AiService = AiService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], AiService);
//# sourceMappingURL=ai.service.js.map