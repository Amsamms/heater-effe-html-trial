/**
 * AI Chat Interface - Core Orchestrator
 * Manages conversation, tool use loop, and coordinates all AI subsystems
 */

import { createProvider } from './llm-provider.js';
import { VisualActionExecutor } from './visual-actions.js';
import { ChatRenderer } from './chat-renderer.js';
import { AnalysisEngine } from './analysis-engine.js';
import { TOOLS } from './tool-definitions.js';
import { buildSystemPrompt } from './system-prompt.js';
import { getScenario } from './scenario-presets.js';
import { INPUT_METADATA } from '../data/defaults.js';

const MAX_TOOL_ROUNDS = 10;
const MAX_HISTORY_MESSAGES = 20;

export class ChatInterface {
    constructor(heaterEngine, uiManager) {
        this.engine = heaterEngine;
        this.uiManager = uiManager;
        this.provider = null;
        this.visual = new VisualActionExecutor();
        this.renderer = null;
        this.analysis = new AnalysisEngine(heaterEngine);
        this.messages = []; // Conversation history
        this.lastResults = null;
        this.isProcessing = false;
        this.handleCalculateFn = null; // Set from main.js
    }

    /**
     * Initialize all subsystems and bind DOM events
     */
    async initialize() {
        console.log('ChatInterface: Initializing...');

        // Create LLM provider (model can be overridden via secret selector)
        const savedModel = localStorage.getItem('eprom-ai-model');
        this.provider = createProvider('claude', {
            model: savedModel || 'claude-haiku-4-5-20251001',
        });

        // Initialize visual action executor
        this.visual.init();

        // Initialize chat renderer
        const chatMessagesEl = document.getElementById('chat-messages');
        if (chatMessagesEl) {
            this.renderer = new ChatRenderer(chatMessagesEl);
        }

        // Bind DOM events
        this.bindEvents();

        // Show initial quick chips
        this.updateQuickChips();

        console.log('ChatInterface: Initialized');
    }

    /**
     * Bind chat input events
     */
    bindEvents() {
        const input = document.getElementById('chat-input');
        const sendBtn = document.getElementById('chat-send');

        if (input) {
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.handleUserMessage(input.value.trim());
                    input.value = '';
                }
            });
        }

        if (sendBtn) {
            sendBtn.addEventListener('click', () => {
                if (input) {
                    this.handleUserMessage(input.value.trim());
                    input.value = '';
                }
            });
        }

        // Secret model switcher: 10 clicks on chat header logo
        this.setupSecretModelSwitcher();
    }

    /**
     * Main message handling flow
     * @param {string} text - User's message
     */
    async handleUserMessage(text) {
        if (!text || this.isProcessing) return;
        if (!this.renderer) return;

        this.isProcessing = true;

        // Render user message
        this.renderer.addUserMessage(text);
        this.renderer.removeQuickChips();

        // Add to conversation history
        this.messages.push({ role: 'user', content: text });

        // Trim history if too long
        this.trimHistory();

        // Show typing indicator
        this.renderer.showTypingIndicator();

        try {
            // Build system prompt with current state
            const system = buildSystemPrompt(this.lastResults);

            // Send to LLM with tool definitions
            let response = await this.provider.sendMessage({
                messages: this.messages,
                system,
                tools: TOOLS,
                maxTokens: 4096,
            });

            // Tool use loop: execute tools and continue until end_turn
            let rounds = 0;
            while (response.stopReason === 'tool_use' && rounds < MAX_TOOL_ROUNDS) {
                rounds++;

                // Add assistant's response (with tool_use blocks) to history
                this.messages.push({ role: 'assistant', content: response.rawContent });

                // Execute each tool call and collect results
                const toolResults = [];
                for (const toolCall of response.toolCalls) {
                    const result = await this.executeToolCall(toolCall);
                    toolResults.push({
                        type: 'tool_result',
                        tool_use_id: toolCall.id,
                        content: JSON.stringify(result),
                    });
                }

                // Add tool results to history
                this.messages.push({ role: 'user', content: toolResults });

                // Send back to LLM for next round
                response = await this.provider.sendMessage({
                    messages: this.messages,
                    system,
                    tools: TOOLS,
                    maxTokens: 4096,
                });
            }

            // Render final AI text response
            this.renderer.hideTypingIndicator();

            if (response.content) {
                this.renderer.addAIMessage(response.content);
                // Add final assistant response to history
                this.messages.push({ role: 'assistant', content: response.rawContent || response.content });
            }

            // Update quick chips based on current context
            this.updateQuickChips();

        } catch (error) {
            console.error('Chat error:', error);
            this.renderer.hideTypingIndicator();
            this.renderer.addErrorMessage(error.message || 'Something went wrong. Please try again.');
        } finally {
            this.isProcessing = false;
        }
    }

    /**
     * Execute a single tool call and return the result
     * @param {Object} toolCall - { id, name, input }
     * @returns {Object} Tool execution result
     */
    async executeToolCall(toolCall) {
        const { name, input } = toolCall;
        console.log(`Executing tool: ${name}`, input);

        try {
            switch (name) {
                case 'fill_inputs':
                    return await this.handleFillInputs(input);
                case 'trigger_calculate':
                    return await this.handleTriggerCalculate();
                case 'get_current_results':
                    return this.handleGetResults(input);
                case 'get_current_inputs':
                    return this.handleGetInputs(input);
                case 'load_scenario':
                    return await this.handleLoadScenario(input);
                case 'scroll_to_section':
                    return this.handleScrollToSection(input);
                case 'show_insight':
                    return this.handleShowInsight(input);
                default:
                    return { error: `Unknown tool: ${name}` };
            }
        } catch (error) {
            console.error(`Tool execution error (${name}):`, error);
            return { error: error.message };
        }
    }

    /**
     * Tool: Fill input fields
     */
    async handleFillInputs(input) {
        const { fields, animate = true } = input;
        const validFields = fields.filter((f) => document.getElementById(f.name));

        if (validFields.length === 0) {
            return { success: false, error: 'No valid fields found' };
        }

        await this.visual.fillFields(validFields, animate);

        return {
            success: true,
            filled: validFields.map((f) => `${f.name}=${f.value}`),
            count: validFields.length,
        };
    }

    /**
     * Tool: Trigger calculation
     */
    async handleTriggerCalculate() {
        // Visual animation: cursor moves to button and clicks it
        await this.visual.clickCalculate();

        // Wait for the button click handler (handleCalculate in main.js) to finish
        await new Promise((r) => setTimeout(r, 800));

        // Read the results that handleCalculate produced (it sets chatInterface.lastResults)
        if (this.lastResults) {
            return {
                success: true,
                kpis: this.lastResults.kpis,
                metadata: this.lastResults.metadata,
            };
        }

        // Fallback: if lastResults wasn't set, calculate directly
        const inputs = this.uiManager.gatherInputs();
        const validation = this.engine.validateInputs(inputs);
        if (!validation.valid) {
            return { success: false, errors: validation.errors };
        }

        const results = this.engine.calculate(inputs);
        this.lastResults = results;
        await this.uiManager.displayResults(results);

        return {
            success: true,
            kpis: results.kpis,
            metadata: results.metadata,
        };
    }

    /**
     * Tool: Get current results
     */
    handleGetResults(input) {
        if (!this.lastResults) {
            return { hasResults: false, message: 'No calculation has been performed yet.' };
        }

        const section = input?.section || 'all';
        const r = this.lastResults;

        if (section === 'kpis') return { hasResults: true, kpis: r.kpis };
        if (section === 'fuel_data') return { hasResults: true, fuel_data: r.fuel_data };
        if (section === 'performance') return { hasResults: true, performance: r.performance };
        if (section === 'energy_balance') return { hasResults: true, energy_balance: r.charts?.energy_balance };

        // Section 'all' - return non-zero values to save tokens
        const filteredOutputs = {};
        if (r.all_outputs) {
            for (const [key, val] of Object.entries(r.all_outputs)) {
                if (val !== 0 && val !== null && val !== undefined) {
                    filteredOutputs[key] = typeof val === 'number' ? parseFloat(val.toFixed(4)) : val;
                }
            }
        }

        return {
            hasResults: true,
            kpis: r.kpis,
            fuel_data: r.fuel_data,
            performance: r.performance,
            energy_balance: r.charts?.energy_balance,
            metadata: r.metadata,
        };
    }

    /**
     * Tool: Get current inputs
     */
    handleGetInputs(input) {
        const section = input?.section || 'all';
        const allInputs = this.uiManager.gatherInputs();

        if (section === 'all') return allInputs;

        // Filter by section
        const sectionFields = INPUT_METADATA
            .filter((f) => f.section === section)
            .map((f) => f.name);

        const filtered = {};
        for (const name of sectionFields) {
            filtered[name] = allInputs[name];
        }
        return filtered;
    }

    /**
     * Tool: Load a preset scenario
     */
    async handleLoadScenario(input) {
        const scenario = getScenario(input.scenario);
        if (!scenario) {
            return { success: false, error: `Unknown scenario: ${input.scenario}` };
        }

        // Fill all fields from the scenario (no animation for bulk load)
        const fields = Object.entries(scenario.inputs).map(([name, value]) => ({ name, value }));
        await this.visual.fillFields(fields, false);

        // Auto-calculate if requested (default true)
        if (input.auto_calculate !== false) {
            await new Promise((r) => setTimeout(r, 300));
            const results = this.engine.calculate(scenario.inputs);
            this.lastResults = results;
            await this.uiManager.displayResults(results);

            return {
                success: true,
                scenario: scenario.name,
                description: scenario.description,
                calculated: true,
                kpis: results.kpis,
            };
        }

        return {
            success: true,
            scenario: scenario.name,
            description: scenario.description,
            calculated: false,
        };
    }

    /**
     * Tool: Scroll to section
     */
    handleScrollToSection(input) {
        this.visual.scrollToSection(input.section);
        return { success: true, scrolledTo: input.section };
    }

    /**
     * Tool: Show insight card
     */
    handleShowInsight(input) {
        if (this.renderer) {
            this.renderer.renderInsightCard(input.title, input.text, input.category);
        }
        return { success: true, displayed: true };
    }

    /**
     * Update quick action chips based on current state
     */
    updateQuickChips() {
        if (!this.renderer) return;

        const hasResults = !!this.lastResults;

        const chips = hasResults
            ? [
                { label: 'Optimize', icon: 'fa-magic', message: 'How can I optimize the current heater efficiency?' },
                { label: 'Compare to Design', icon: 'fa-balance-scale', message: 'Compare current results to design values' },
                { label: 'What-if Analysis', icon: 'fa-flask', message: 'What if I reduce O2 to 2.5%?' },
                { label: 'Explain Results', icon: 'fa-info-circle', message: 'Explain the current calculation results in detail' },
            ]
            : [
                { label: 'Calculate Now', icon: 'fa-calculator', message: 'Calculate with current input values' },
                { label: 'Load Optimal', icon: 'fa-star', message: 'Load the optimal efficiency scenario and calculate' },
                { label: 'Load Stress Test', icon: 'fa-bolt', message: 'Load the stress test scenario and calculate' },
                { label: 'Explain Parameters', icon: 'fa-question-circle', message: 'Explain the key input parameters and what they mean' },
            ];

        this.renderer.showQuickChips(chips, (message) => {
            this.handleUserMessage(message);
        });
    }

    /**
     * Trim conversation history to prevent token overflow
     */
    trimHistory() {
        if (this.messages.length <= MAX_HISTORY_MESSAGES) return;

        // Keep first message (for context) and last N messages
        const keep = MAX_HISTORY_MESSAGES - 2;
        const trimmed = this.messages.slice(-keep);

        // Add a summary message at the start
        this.messages = [
            {
                role: 'user',
                content: '[Earlier conversation messages have been trimmed for brevity. Continue from the most recent context.]',
            },
            ...trimmed,
        ];
    }

    /**
     * Secret model switcher Easter egg
     * 10 consecutive clicks on the EPROM logo within 2 seconds
     */
    setupSecretModelSwitcher() {
        const logo = document.getElementById('eprom-chat-logo');
        if (!logo) return;

        let clickCount = 0;
        let clickTimer = null;

        logo.addEventListener('click', () => {
            clickCount++;

            if (clickTimer) clearTimeout(clickTimer);
            clickTimer = setTimeout(() => {
                clickCount = 0;
            }, 2000);

            if (clickCount >= 10) {
                clickCount = 0;
                clearTimeout(clickTimer);
                this.toggleModelSelector();
            }
        });
    }

    /**
     * Toggle the hidden model selector
     */
    toggleModelSelector() {
        const selector = document.getElementById('model-selector');
        if (!selector) return;

        selector.classList.toggle('visible');

        const select = selector.querySelector('select');
        if (select && !select.dataset.bound) {
            select.dataset.bound = 'true';
            const savedModel = localStorage.getItem('eprom-ai-model');
            if (savedModel) select.value = savedModel;

            select.addEventListener('change', (e) => {
                const model = e.target.value;
                localStorage.setItem('eprom-ai-model', model);
                this.provider = createProvider('claude', { model });
                console.log(`Model switched to: ${model}`);
                if (this.renderer) {
                    this.renderer.addAIMessage(`Model switched to **${this.getModelDisplayName(model)}**. Responses will use this model going forward.`);
                }
            });
        }
    }

    /**
     * Get display name for model ID
     */
    getModelDisplayName(modelId) {
        const names = {
            'claude-sonnet-4-5-20250929': 'Sonnet 4.5',
            'claude-opus-4-6': 'Opus 4.6 (Premium)',
            'claude-haiku-4-5-20251001': 'Haiku 4.5 (Economy)',
        };
        return names[modelId] || modelId;
    }

    /**
     * Open chat panel
     */
    open() {
        const panel = document.getElementById('chat-panel');
        if (panel && typeof bootstrap !== 'undefined') {
            const offcanvas = bootstrap.Offcanvas.getOrCreateInstance(panel);
            offcanvas.show();
        }
    }

    /**
     * Close chat panel
     */
    close() {
        const panel = document.getElementById('chat-panel');
        if (panel && typeof bootstrap !== 'undefined') {
            const offcanvas = bootstrap.Offcanvas.getOrCreateInstance(panel);
            offcanvas.hide();
        }
    }
}
