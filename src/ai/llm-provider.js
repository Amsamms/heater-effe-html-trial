/**
 * LLM Provider Factory
 * Creates provider instances by name - easy to add Gemini/OpenAI later
 */

import { ClaudeProvider } from './providers/claude-provider.js';

const PROVIDERS = {
    claude: ClaudeProvider,
};

/**
 * Create an LLM provider instance
 * @param {string} name - Provider name ('claude', 'gemini', 'openai')
 * @param {Object} [config] - Provider-specific config
 * @returns {BaseLLMProvider}
 */
export function createProvider(name = 'claude', config = {}) {
    const ProviderClass = PROVIDERS[name];
    if (!ProviderClass) {
        throw new Error(`Unknown LLM provider: "${name}". Available: ${Object.keys(PROVIDERS).join(', ')}`);
    }
    return new ProviderClass(config);
}
