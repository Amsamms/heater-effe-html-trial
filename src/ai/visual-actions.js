/**
 * Visual Action Executor
 * Handles animated AI interactions: cursor movement, field typing, button clicking
 * Uses the #ai-cursor element defined in index.html
 */

import { INPUT_METADATA } from '../data/defaults.js';

// Map field names to their containing collapse section IDs
const FIELD_TO_COLLAPSE = {};
for (const field of INPUT_METADATA) {
    FIELD_TO_COLLAPSE[field.name] = `fields-${field.section}-collapse`;
}

export class VisualActionExecutor {
    constructor() {
        this.isExecuting = false;
        this.abortController = null;
        this.cursor = null;
        this.typeSpeed = { min: 30, max: 60 };
    }

    /**
     * Initialize cursor element reference
     */
    init() {
        this.cursor = document.getElementById('ai-cursor');
    }

    /**
     * Abort any running visual sequence
     */
    abort() {
        if (this.abortController) {
            this.abortController.abort();
            this.abortController = null;
        }
        this.isExecuting = false;
        this.hideCursor();
    }

    /**
     * Fill multiple fields with visual animation
     * @param {Array<{name: string, value: number}>} fields
     * @param {boolean} animate - Whether to animate (true) or instant fill (false)
     */
    async fillFields(fields, animate = true) {
        if (this.isExecuting) return;
        this.isExecuting = true;
        this.abortController = new AbortController();

        try {
            for (const { name, value } of fields) {
                if (this.abortController.signal.aborted) break;

                await this.ensureSectionExpanded(name);

                const input = document.getElementById(name);
                if (!input) {
                    console.warn(`Field not found: ${name}`);
                    continue;
                }

                if (animate) {
                    await this.animateCursorTo(input);
                    input.classList.add('ai-highlighting');
                    await this.typeValue(input, value);
                    input.classList.remove('ai-highlighting');
                    input.classList.add('ai-filled');
                    await this.wait(200);
                    input.classList.remove('ai-filled');
                } else {
                    input.value = value;
                    input.dispatchEvent(new Event('input', { bubbles: true }));
                }
            }
        } finally {
            this.isExecuting = false;
            this.hideCursor();
        }
    }

    /**
     * Click the Calculate button with visual animation
     */
    async clickCalculate() {
        const btn = document.getElementById('calculate-btn');
        if (!btn) return;

        this.isExecuting = true;

        try {
            await this.animateCursorTo(btn);
            btn.classList.add('ai-clicking');
            await this.wait(150);
            btn.classList.remove('ai-clicking');
            btn.click();
            await this.wait(300);
        } finally {
            this.isExecuting = false;
            this.hideCursor();
        }
    }

    /**
     * Animate the AI cursor to a target element
     * @param {HTMLElement} element
     */
    async animateCursorTo(element) {
        if (!this.cursor) this.init();
        if (!this.cursor) return;

        const rect = element.getBoundingClientRect();
        const targetX = rect.left + rect.width / 2;
        const targetY = rect.top + rect.height / 2;

        // Show cursor
        this.cursor.style.display = 'block';
        this.cursor.style.transition = 'left 0.5s cubic-bezier(0.4, 0, 0.2, 1), top 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        this.cursor.style.left = `${targetX}px`;
        this.cursor.style.top = `${targetY}px`;

        // Ensure element is visible in viewport
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });

        await this.wait(550);
    }

    /**
     * Type a value character by character into an input
     * @param {HTMLInputElement} input
     * @param {number} value
     */
    async typeValue(input, value) {
        const valueStr = String(value);
        input.value = '';
        input.focus();

        for (const char of valueStr) {
            if (this.abortController?.signal.aborted) break;
            input.value += char;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            const delay = this.typeSpeed.min + Math.random() * (this.typeSpeed.max - this.typeSpeed.min);
            await this.wait(delay);
        }

        input.blur();
    }

    /**
     * Ensure the Bootstrap collapse section containing a field is expanded
     * @param {string} fieldName
     */
    async ensureSectionExpanded(fieldName) {
        const collapseId = FIELD_TO_COLLAPSE[fieldName];
        if (!collapseId) return;

        const collapseEl = document.getElementById(collapseId);
        if (!collapseEl) return;

        if (!collapseEl.classList.contains('show')) {
            const bsCollapse = bootstrap.Collapse.getOrCreateInstance(collapseEl, { toggle: false });
            bsCollapse.show();
            await this.wait(400);
        }
    }

    /**
     * Hide the AI cursor
     */
    hideCursor() {
        if (!this.cursor) this.init();
        if (this.cursor) {
            this.cursor.style.display = 'none';
        }
    }

    /**
     * Scroll to a specific section
     * @param {string} sectionId
     */
    scrollToSection(sectionId) {
        const el = document.getElementById(sectionId);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    /**
     * Wait for specified milliseconds (abort-aware)
     * @param {number} ms
     */
    wait(ms) {
        return new Promise((resolve, reject) => {
            const timer = setTimeout(resolve, ms);
            if (this.abortController) {
                this.abortController.signal.addEventListener('abort', () => {
                    clearTimeout(timer);
                    resolve();
                }, { once: true });
            }
        });
    }
}
