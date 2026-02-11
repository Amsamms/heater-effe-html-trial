/**
 * Chat Renderer
 * Handles rendering messages, typing indicators, quick chips, and insight cards
 */

// EPROM logo drops SVG for AI avatar (blue + green drops from EPROM branding)
const EPROM_CHIP_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" width="22" height="22">
  <defs>
    <linearGradient id="epBlue" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#2196F3"/>
      <stop offset="100%" style="stop-color:#1565C0"/>
    </linearGradient>
    <linearGradient id="epGreen" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#8CC63F"/>
      <stop offset="100%" style="stop-color:#4CAF50"/>
    </linearGradient>
  </defs>
  <!-- Blue drop (left, larger) -->
  <path d="M13 6 C13 6 5 18 5 23 C5 27.4 8.6 31 13 31 C17.4 31 21 27.4 21 23 C21 18 13 6 13 6Z" fill="url(#epBlue)"/>
  <!-- Green drop (right, smaller, tilted) -->
  <path d="M24 8 C24 8 18 17 18 20.5 C18 23.8 20.7 26.5 24 26.5 C27.3 26.5 30 23.8 30 20.5 C30 17 24 8 24 8Z" fill="url(#epGreen)"/>
</svg>`;

export class ChatRenderer {
    constructor(chatMessagesEl) {
        this.container = chatMessagesEl;
    }

    /**
     * Add a user message bubble
     * @param {string} text
     */
    addUserMessage(text) {
        const msg = document.createElement('div');
        msg.className = 'chat-message user-message d-flex gap-2 mb-3';
        msg.innerHTML = `
            <div class="chat-avatar">
                <i class="fas fa-user"></i>
            </div>
            <div class="chat-bubble">
                <p class="mb-0">${this.escapeHtml(text)}</p>
            </div>
        `;
        this.container.appendChild(msg);
        this.scrollToBottom();
    }

    /**
     * Add an AI message bubble with markdown support
     * @param {string} text - Markdown text
     * @returns {HTMLElement} The message element (for later updates)
     */
    addAIMessage(text) {
        const msg = document.createElement('div');
        msg.className = 'chat-message ai-message d-flex gap-2 mb-3';
        msg.innerHTML = `
            <div class="chat-avatar">
                ${EPROM_CHIP_SVG}
            </div>
            <div class="chat-bubble">
                ${this.renderMarkdown(text)}
            </div>
        `;
        this.container.appendChild(msg);
        this.scrollToBottom();
        return msg;
    }

    /**
     * Add an error message bubble
     * @param {string} text
     */
    addErrorMessage(text) {
        const msg = document.createElement('div');
        msg.className = 'chat-message error-message d-flex gap-2 mb-3';
        msg.innerHTML = `
            <div class="chat-avatar" style="background: linear-gradient(135deg, #ef5350, #c62828);">
                <i class="fas fa-exclamation-triangle"></i>
            </div>
            <div class="chat-bubble">
                <p class="mb-0">${this.escapeHtml(text)}</p>
            </div>
        `;
        this.container.appendChild(msg);
        this.scrollToBottom();
    }

    /**
     * Show typing indicator
     * @returns {HTMLElement} The indicator element (call remove() to hide)
     */
    showTypingIndicator() {
        const indicator = document.createElement('div');
        indicator.className = 'chat-message ai-message d-flex gap-2 mb-3';
        indicator.id = 'typing-indicator';
        indicator.innerHTML = `
            <div class="chat-avatar">
                ${EPROM_CHIP_SVG}
            </div>
            <div class="chat-bubble">
                <div class="typing-indicator">
                    <span></span><span></span><span></span>
                </div>
            </div>
        `;
        this.container.appendChild(indicator);
        this.scrollToBottom();
        return indicator;
    }

    /**
     * Hide typing indicator
     */
    hideTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) indicator.remove();
    }

    /**
     * Show context-aware quick action chips
     * @param {Array<{label: string, icon: string, message: string}>} chips
     * @param {Function} onChipClick - Callback when a chip is clicked
     */
    showQuickChips(chips, onChipClick) {
        this.removeQuickChips();

        const wrapper = document.createElement('div');
        wrapper.className = 'quick-chips';
        wrapper.id = 'quick-chips';

        for (const chip of chips) {
            const btn = document.createElement('button');
            btn.className = 'quick-chip';
            btn.innerHTML = `<i class="fas ${chip.icon}"></i> ${chip.label}`;
            btn.addEventListener('click', () => {
                this.removeQuickChips();
                onChipClick(chip.message);
            });
            wrapper.appendChild(btn);
        }

        this.container.appendChild(wrapper);
        this.scrollToBottom();
    }

    /**
     * Remove quick chips from chat
     */
    removeQuickChips() {
        const existing = document.getElementById('quick-chips');
        if (existing) existing.remove();
    }

    /**
     * Render an insight card in chat
     * @param {string} title
     * @param {string} text
     * @param {string} category - 'tip', 'warning', 'info', 'benchmark'
     */
    renderInsightCard(title, text, category = 'tip') {
        const icons = {
            tip: 'fa-lightbulb',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle',
            benchmark: 'fa-chart-line',
        };

        // Wrap insight card in an AI message bubble so it persists
        // (never append inside the typing indicator which gets removed)
        const msg = document.createElement('div');
        msg.className = 'chat-message ai-message d-flex gap-2 mb-3';
        msg.innerHTML = `
            <div class="chat-avatar">
                ${EPROM_CHIP_SVG}
            </div>
            <div class="chat-bubble" style="padding: 0; background: none; border: none;">
                <div class="insight-card insight-${category}">
                    <div class="insight-header">
                        <i class="fas ${icons[category] || icons.tip}"></i>
                        <span>${this.escapeHtml(title)}</span>
                    </div>
                    <div>${this.renderMarkdown(text)}</div>
                </div>
            </div>
        `;

        // Insert before the typing indicator if present, otherwise at the end
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            this.container.insertBefore(msg, typingIndicator);
        } else {
            this.container.appendChild(msg);
        }
        this.scrollToBottom();
    }

    /**
     * Basic markdown to HTML renderer
     * Supports: bold, italic, code, code blocks, lists, links
     */
    renderMarkdown(text) {
        if (!text) return '';

        let html = this.escapeHtml(text);

        // Code blocks (```)
        html = html.replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>');

        // Inline code
        html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

        // Bold
        html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

        // Italic
        html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');

        // Unordered lists
        html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
        html = html.replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>');

        // Ordered lists
        html = html.replace(/^\d+\. (.+)$/gm, '<li>$1</li>');

        // Paragraphs (double newlines)
        html = html.replace(/\n\n/g, '</p><p>');

        // Single newlines to <br>
        html = html.replace(/\n/g, '<br>');

        // Wrap in paragraph
        html = `<p>${html}</p>`;

        // Clean up empty paragraphs
        html = html.replace(/<p>\s*<\/p>/g, '');

        return html;
    }

    /**
     * Escape HTML special characters
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    /**
     * Scroll chat to bottom
     */
    scrollToBottom() {
        requestAnimationFrame(() => {
            this.container.scrollTop = this.container.scrollHeight;
        });
    }
}
