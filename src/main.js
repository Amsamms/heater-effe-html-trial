/**
 * Heater Efficiency Calculator - Main Entry Point
 * Author: Ahmed Mohamed Sabri
 * Updated for Maxton template with fire theme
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
    // Calculate button (header)
    const calculateBtn = document.getElementById('calculate-btn');
    if (calculateBtn) {
        calculateBtn.addEventListener('click', handleCalculate);
    }

    // Calculate button (mobile)
    const calculateBtnMobile = document.getElementById('calculate-btn-mobile');
    if (calculateBtnMobile) {
        calculateBtnMobile.addEventListener('click', handleCalculate);
    }

    // Form submission (prevent default)
    const form = document.getElementById('heater-input-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            handleCalculate(e);
        });
    }

    // Load defaults button
    const loadDefaultsBtn = document.getElementById('load-defaults');
    if (loadDefaultsBtn) {
        loadDefaultsBtn.addEventListener('click', loadDefaultInputs);
    }

    // Theme toggle
    const toggleThemeBtn = document.getElementById('toggle-theme');
    if (toggleThemeBtn) {
        toggleThemeBtn.addEventListener('click', toggleTheme);
    }

    // Chat panel controls - using Bootstrap offcanvas
    const openChatBtn = document.getElementById('open-chat');
    const navOpenChatBtn = document.getElementById('nav-open-chat');
    const chatFab = document.getElementById('chat-fab');
    const chatPanel = document.getElementById('chat-panel');

    if (chatPanel) {
        const bsOffcanvas = new bootstrap.Offcanvas(chatPanel);

        if (openChatBtn) {
            openChatBtn.addEventListener('click', () => bsOffcanvas.show());
        }
        if (navOpenChatBtn) {
            navOpenChatBtn.addEventListener('click', () => bsOffcanvas.show());
        }
        if (chatFab) {
            chatFab.addEventListener('click', () => bsOffcanvas.show());
        }
    }

    // Sound toggle
    const toggleSoundBtn = document.getElementById('toggle-sound');
    if (toggleSoundBtn) {
        toggleSoundBtn.addEventListener('click', toggleAmbientSound);
    }

    // Real-time input validation
    if (form) {
        form.addEventListener('input', handleInputChange);
    }
}

/**
 * Handle calculation
 */
async function handleCalculate(event) {
    if (event) event.preventDefault();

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
            input.classList.add('is-invalid');
        } else {
            input.classList.remove('is-invalid');
        }
    }
}

/**
 * Toggle ambient fire sound
 */
function toggleAmbientSound() {
    const audio = document.getElementById('ambient-sound');
    const btn = document.getElementById('toggle-sound');
    const icon = btn ? btn.querySelector('i') : null;

    if (!audio) return;

    if (audio.paused) {
        audio.volume = 0.3;
        audio.play().then(() => {
            if (icon) icon.textContent = 'volume_up';
            if (btn) btn.classList.add('sound-on');
        }).catch(err => {
            console.warn('Audio play blocked:', err.message);
        });
    } else {
        audio.pause();
        if (icon) icon.textContent = 'volume_off';
        if (btn) btn.classList.remove('sound-on');
    }
}

/**
 * Toggle theme (dark/light)
 */
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-bs-theme');
    const icon = document.querySelector('#toggle-theme i');

    if (currentTheme === 'dark') {
        html.setAttribute('data-bs-theme', 'light');
        if (icon) icon.textContent = 'light_mode';
        localStorage.setItem('theme', 'light');
    } else {
        html.setAttribute('data-bs-theme', 'dark');
        if (icon) icon.textContent = 'dark_mode';
        localStorage.setItem('theme', 'dark');
    }
}

/**
 * Hide loading screen with animation
 */
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 600);
    }
}

/**
 * Show error screen
 */
function showErrorScreen(error) {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.innerHTML = `
            <div class="loading-content text-center">
                <i class="fas fa-exclamation-triangle" style="font-size: 4rem; color: #ef5350;"></i>
                <h3 class="mt-3" style="color: #ef5350;">Initialization Failed</h3>
                <p class="text-secondary">${error.message}</p>
                <button onclick="location.reload()" class="btn fire-btn-primary rounded-5 mt-3">
                    <i class="fas fa-redo me-1"></i> Reload Application
                </button>
            </div>
        `;
    }
}

/**
 * Check and restore theme preference
 */
function restoreThemePreference() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.documentElement.setAttribute('data-bs-theme', 'light');
        const icon = document.querySelector('#toggle-theme i');
        if (icon) icon.textContent = 'light_mode';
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
