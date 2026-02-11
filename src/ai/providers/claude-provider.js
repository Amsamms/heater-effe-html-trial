/**
 * Claude LLM Provider
 * Communicates with Claude API via /api/chat serverless function
 */

import { BaseLLMProvider } from './base-provider.js';

export class ClaudeProvider extends BaseLLMProvider {
    constructor(config = {}) {
        super(config);
        this.endpoint = config.endpoint || '/api/chat';
        this.defaultModel = config.model || 'claude-sonnet-4-5-20250929';
    }

    get name() {
        return 'claude';
    }

    /**
     * Send message to Claude via backend proxy
     */
    async sendMessage({ messages, system, tools, maxTokens, model }) {
        const body = {
            messages,
            max_tokens: maxTokens || 4096,
            model: model || this.defaultModel,
        };

        if (system) {
            body.system = system;
        }

        if (tools && tools.length > 0) {
            body.tools = tools;
        }

        const response = await fetch(this.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            const errorMsg = errorData.error || `API error: ${response.status}`;

            if (response.status === 429) {
                throw new Error(`Rate limited. Please wait ${errorData.retryAfter || 30}s and try again.`);
            }
            throw new Error(errorMsg);
        }

        const data = await response.json();
        return this.normalizeResponse(data);
    }

    /**
     * Normalize Claude API response to a standard format
     */
    normalizeResponse(data) {
        const textParts = [];
        const toolCalls = [];

        for (const block of data.content || []) {
            if (block.type === 'text') {
                textParts.push(block.text);
            } else if (block.type === 'tool_use') {
                toolCalls.push({
                    id: block.id,
                    name: block.name,
                    input: block.input,
                });
            }
        }

        return {
            content: textParts.join('\n'),
            toolCalls,
            rawContent: data.content,
            stopReason: data.stop_reason,
            usage: data.usage || {},
        };
    }
}
