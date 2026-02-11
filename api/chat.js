import Anthropic from '@anthropic-ai/sdk';

// Load .env.local for local dev only (on Vercel, env vars are injected automatically)
try {
    const { config } = await import('dotenv');
    const { resolve } = await import('path');
    config({ path: resolve(process.cwd(), '.env.local') });
} catch (_) {
    // dotenv not needed on Vercel
}

export default async function handler(req, res) {
    // CORS headers for local dev
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const apiKey = process.env.ANTHROPIC_API_KEY;
        if (!apiKey) {
            return res.status(500).json({ error: 'ANTHROPIC_API_KEY environment variable is not configured.' });
        }

        const client = new Anthropic({ apiKey });

        const { messages, system, tools, max_tokens, model } = req.body;

        if (!messages || !Array.isArray(messages)) {
            return res.status(400).json({ error: 'messages array is required' });
        }

        const params = {
            model: model || 'claude-haiku-4-5-20251001',
            max_tokens: max_tokens || 4096,
            messages,
        };

        if (system) {
            params.system = system;
        }

        if (tools && tools.length > 0) {
            params.tools = tools;
        }

        const response = await client.messages.create(params);

        return res.status(200).json(response);
    } catch (error) {
        console.error('Claude API error:', error);

        if (error.status === 429) {
            return res.status(429).json({
                error: 'Rate limit exceeded. Please wait a moment and try again.',
                retryAfter: error.headers?.['retry-after'] || 30,
            });
        }

        if (error.status === 401) {
            return res.status(401).json({ error: 'Invalid API key configuration.' });
        }

        return res.status(500).json({
            error: 'AI service temporarily unavailable.',
            details: error.message,
        });
    }
}
