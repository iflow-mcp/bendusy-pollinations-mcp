/**
 * Pollinations文本API实现
 */
export declare class PollinationsTextAudioAPI {
    private baseTextUrl;
    /**
     * 生成文本 (GET方法)
     * @param prompt 提示词
     * @param options 选项
     * @returns 生成的文本
     */
    generateTextGet(prompt: string, options?: {
        model?: string;
        seed?: number;
        json?: boolean;
        system?: string;
        private?: boolean;
    }): Promise<any>;
    /**
     * 生成文本 (POST方法)
     * @param messages 消息数组
     * @param options 选项
     * @returns 生成的文本
     */
    generateTextPost(messages: Array<{
        role: string;
        content: string | Array<{
            type: string;
            text?: string;
            image_url?: {
                url: string;
            };
        }>;
    }>, options?: {
        model?: string;
        seed?: number;
        jsonMode?: boolean;
        private?: boolean;
    }): Promise<any>;
    /**
     * 获取可用模型列表
     * @param type 模型类型 ('text')
     * @returns 模型列表
     */
    getAvailableModels(type?: 'text'): Promise<any>;
}
