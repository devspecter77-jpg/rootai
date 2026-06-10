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
exports.ImageProcessor = void 0;
const bull_1 = require("@nestjs/bull");
const ai_service_1 = require("./ai.service");
const image_service_1 = require("../image/image.service");
const user_service_1 = require("../user/user.service");
let ImageProcessor = class ImageProcessor {
    constructor(aiService, imageService, userService) {
        this.aiService = aiService;
        this.imageService = imageService;
        this.userService = userService;
    }
    async handleGeneration(job) {
        const { imageId, prompt, userId } = job.data;
        try {
            await this.imageService.updateStatus(imageId, 'processing');
            const imageBuffer = await this.aiService.generateImage(prompt);
            const base64Image = `data:image/png;base64,${imageBuffer.toString('base64')}`;
            await this.imageService.updateStatus(imageId, 'completed', base64Image);
            await this.userService.incrementImageCount(userId);
            return { success: true, imageId };
        }
        catch (error) {
            console.error('Image generation failed:', error);
            await this.imageService.updateStatus(imageId, 'failed', null, error.message);
            throw error;
        }
    }
};
exports.ImageProcessor = ImageProcessor;
__decorate([
    (0, bull_1.Process)('generate'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ImageProcessor.prototype, "handleGeneration", null);
exports.ImageProcessor = ImageProcessor = __decorate([
    (0, bull_1.Processor)('image-generation'),
    __metadata("design:paramtypes", [ai_service_1.AiService,
        image_service_1.ImageService,
        user_service_1.UserService])
], ImageProcessor);
//# sourceMappingURL=image.processor.js.map