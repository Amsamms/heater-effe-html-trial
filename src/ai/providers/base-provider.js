/**
 * Base LLM Provider - Abstract interface for AI providers
 * All providers must implement sendMessage()
 */

export class BaseLLMProvider {
    constructor(config = {}) {
        if (new.target === BaseLLMProvider) {
            throw new Error('BaseLLMProvider is abstract and cannot be instantiated directly');
        }
        this.config = config;
    }

    /**
     * Send a message to the LLM
     * @param {Object} params
     * @param {Array} params.messages - Conversation messages
     * @param {string} [params.system] - System prompt
     * @param {Array} [params.tools] - Tool definitions
     * @param {number} [params.maxTokens] - Max response tokens
     * @param {string} [params.model] - Model override
     * @returns {Promise<Object>} Normalized response: { content, toolCalls, rawContent, stopReason, usage }
     */
    async sendMessage({ messages, system, tools, maxTokens, model }) {
        throw new Error('sendMessage() must be implemented by subclass');
    }

    /**
     * Get provider name
     * @returns {string}
     */
    get name() {
        throw new Error('name getter must be implemented by subclass');
    }
}
