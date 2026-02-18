import express from 'express';
import Anthropic from '@anthropic-ai/sdk';
import dotenv from 'dotenv';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Load environment variables from .env or .env.local
dotenv.config({ path: resolve(__dirname, '.env') });
dotenv.config({ path: resolve(__dirname, '.env.local') });

const app = express();
const PORT = process.env.PORT || 3001;

// Parse JSON request bodies
app.use(express.json({ limit: '1mb' }));

// CORS headers
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }
    next();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Chat endpoint — replaces Vercel serverless function at /api/chat
app.post('/api/chat', async (req, res) => {
    try {
        const apiKey = process.env.ANTHROPIC_API_KEY;
        if (!apiKey) {
            return res.status(500).json({
                error: 'ANTHROPIC_API_KEY environment variable is not configured.',
            });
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
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Heater API server running on port ${PORT}`);
});
