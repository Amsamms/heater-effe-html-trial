/**
 * Heater Efficiency Calculator - Main Entry Point
 * Author: Ahmed Mohamed Sabri
 */

// Import styles
import './styles/main.scss';

// Import modules
import { HeaterEngine } from './engine/heater-engine.js';
import { UIManager } from './components/ui-manager.js';
import { ChatInterface } from './ai/chat-interface.js';
import { VisualActionExecutor } from './ai/visual-actions.js';
import { DEFAULT_INPUTS } from './data/defaults.js';

// Global state
let heaterEngine;
let uiManager;
let chatInterface;
let visualExecutor;

/**
 * Initialize the application
 */
async function initializeApp() {
    console.log('🔥 Initializing Heater Efficiency Calculator...');

    try {
        // Initialize calculation engine
        heaterEngine = new HeaterEngine();
        console.log('✅ Calculation engine initialized');

        // Initialize UI manager
        uiManager = new UIManager();
        await uiManager.initialize();
        console.log('✅ UI manager initialized');

        // Initialize visual action executor
        visualExecutor = new VisualActionExecutor();
        console.log('✅ Visual action executor initialized');

        // Initialize AI chat interface
        chatInterface = new ChatInterface(heaterEngine, visualExecutor);
        await chatInterface.initialize();
        console.log('✅ AI chat interface initialized');

        // Set up event listeners
        setupEventListeners();

        // Load default values
        loadDefaultInputs();

        // Hide loading screen, show app
        hideLoadingScreen();

        console.log('🎉 Application ready!');

    } catch (error) {
        console.error('❌ Initialization error:', error);
        showErrorScreen(error);
    }
}

/**
 * Set up event listeners
 */
function setupEventListeners() {
    // Form submission
    const form = document.getElementById('heater-input-form');
    form.addEventListener('submit', handleCalculate);

    // Load defaults button
    const loadDefaultsBtn = document.getElementById('load-defaults');
    loadDefaultsBtn.addEventListener('click', loadDefaultInputs);

    // Sidebar toggle
    const toggleSidebarBtn = document.getElementById('toggle-sidebar');
    toggleSidebarBtn.addEventListener('click', toggleSidebar);

    // Theme toggle
    const toggleThemeBtn = document.getElementById('toggle-theme');
    toggleThemeBtn.addEventListener('click', toggleTheme);

    // Chat panel controls
    const openChatBtn = document.getElementById('open-chat');
    const closeChatBtn = document.getElementById('close-chat');
    const chatFab = document.getElementById('chat-fab');

    openChatBtn.addEventListener('click', () => chatInterface.open());
    closeChatBtn.addEventListener('click', () => chatInterface.close());
    chatFab.addEventListener('click', () => chatInterface.open());

    // Accordion controls
    setupAccordion();

    // Real-time input validation
    form.addEventListener('input', handleInputChange);
}

/**
 * Handle form submission and calculation
 */
async function handleCalculate(event) {
    event.preventDefault();

    console.log('📊 Starting calculation...');

    try {
        // Show loading state
        uiManager.showCalculationLoading();

        // Gather input values
        const inputs = uiManager.gatherInputs();
        console.log('Input values:', inputs);

        // Validate inputs
        const validation = heaterEngine.validateInputs(inputs);
        if (!validation.valid) {
            uiManager.showValidationErrors(validation.errors);
            return;
        }

        // Perform calculation
        const results = heaterEngine.calculate(inputs);
        console.log('Calculation results:', results);

        // Display results
        await uiManager.displayResults(results);

        // Scroll to results
        uiManager.scrollToResults();

        console.log('✅ Calculation complete!');

    } catch (error) {
        console.error('❌ Calculation error:', error);
        uiManager.showError('Calculation failed: ' + error.message);
    } finally {
        uiManager.hideCalculationLoading();
    }
}

/**
 * Load default input values
 */
function loadDefaultInputs() {
    console.log('📝 Loading default inputs...');
    uiManager.setInputValues(DEFAULT_INPUTS);
    uiManager.showNotification('Default values loaded', 'success');
}

/**
 * Handle real-time input changes
 */
function handleInputChange(event) {
    const input = event.target;

    // Real-time validation
    if (input.tagName === 'INPUT' && input.type === 'number') {
        const value = parseFloat(input.value);
        const min = parseFloat(input.min);
        const max = parseFloat(input.max);

        if (value < min || value > max) {
            input.classList.add('invalid');
        } else {
            input.classList.remove('invalid');
        }
    }
}

/**
 * Toggle sidebar visibility (mobile)
 */
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('collapsed');
}

/**
 * Toggle theme (dark/light)
 */
function toggleTheme() {
    const body = document.body;
    const icon = document.querySelector('#toggle-theme i');

    body.classList.toggle('light-theme');

    if (body.classList.contains('light-theme')) {
        icon.className = 'fas fa-sun';
        localStorage.setItem('theme', 'light');
    } else {
        icon.className = 'fas fa-moon';
        localStorage.setItem('theme', 'dark');
    }
}

/**
 * Set up accordion behavior
 */
function setupAccordion() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const targetId = header.dataset.target;
            const content = document.getElementById(targetId);
            const item = header.parentElement;

            // Toggle active state
            item.classList.toggle('active');

            // Toggle content visibility with animation
            if (item.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + 'px';
            } else {
                content.style.maxHeight = '0';
            }
        });
    });
}

/**
 * Hide loading screen with animation
 */
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    const app = document.getElementById('app');

    loadingScreen.style.opacity = '0';
    setTimeout(() => {
        loadingScreen.style.display = 'none';
        app.style.display = 'block';
        app.style.opacity = '1';
    }, 500);
}

/**
 * Show error screen
 */
function showErrorScreen(error) {
    const loadingScreen = document.getElementById('loading-screen');
    loadingScreen.innerHTML = `
        <div class="error-content">
            <i class="fas fa-exclamation-triangle"></i>
            <h2>Initialization Failed</h2>
            <p>${error.message}</p>
            <button onclick="location.reload()" class="btn btn-primary">
                <i class="fas fa-redo"></i>
                Reload Application
            </button>
        </div>
    `;
}

/**
 * Check and restore theme preference
 */
function restoreThemePreference() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        const icon = document.querySelector('#toggle-theme i');
        if (icon) icon.className = 'fas fa-sun';
    }
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        restoreThemePreference();
        initializeApp();
    });
} else {
    restoreThemePreference();
    initializeApp();
}

// Export for debugging in console
window.heaterApp = {
    engine: () => heaterEngine,
    ui: () => uiManager,
    chat: () => chatInterface,
    visual: () => visualExecutor
};
