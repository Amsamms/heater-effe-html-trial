/**
 * UI Manager - Handles all UI interactions and rendering
 * Placeholder - Will be fully implemented in Phase 2, Weeks 4-5
 */

import { INPUT_METADATA, DEFAULT_INPUTS } from '../data/defaults.js';

export class UIManager {
    constructor() {
        this.form = null;
        this.resultsContainer = null;
    }

    /**
     * Initialize UI components
     */
    async initialize() {
        console.log('UIManager: Initializing...');

        this.form = document.getElementById('heater-input-form');
        this.resultsContainer = document.getElementById('results');

        // Generate input fields
        this.generateInputFields();

        console.log('UIManager: Initialized');
    }

    /**
     * Generate input fields from metadata
     */
    generateInputFields() {
        INPUT_METADATA.forEach(field => {
            const container = document.getElementById(`fields-${field.section}`);
            if (!container) return;

            const fieldDiv = document.createElement('div');
            fieldDiv.className = 'input-field';
            fieldDiv.innerHTML = `
                <label for="${field.name}" title="${field.description}">
                    ${field.label}
                    ${field.unit ? `<span class="unit">(${field.unit})</span>` : ''}
                </label>
                <input
                    type="number"
                    id="${field.name}"
                    name="${field.name}"
                    min="${field.min}"
                    max="${field.max}"
                    step="${field.step}"
                    value="${DEFAULT_INPUTS[field.name] || 0}"
                    required
                />
            `;
            container.appendChild(fieldDiv);
        });
    }

    /**
     * Gather input values from form
     */
    gatherInputs() {
        const inputs = {};
        INPUT_METADATA.forEach(field => {
            const input = document.getElementById(field.name);
            if (input) {
                inputs[field.name] = parseFloat(input.value) || 0;
            }
        });
        return inputs;
    }

    /**
     * Set input values programmatically
     */
    setInputValues(values) {
        Object.keys(values).forEach(name => {
            const input = document.getElementById(name);
            if (input) {
                input.value = values[name];
            }
        });
    }

    /**
     * Display calculation results
     */
    async displayResults(results) {
        console.log('UIManager: Displaying results...');

        // Hide empty state, show results
        document.getElementById('empty-state').style.display = 'none';
        document.getElementById('results-content').style.display = 'block';

        // Update KPI cards
        this.updateKPIs(results.kpis);

        // Update charts (placeholder - will use Plotly.js later)
        console.log('Charts data:', results.charts);

        // Update tables
        this.updateTables(results);
    }

    /**
     * Update KPI cards
     */
    updateKPIs(kpis) {
        document.getElementById('kpi-thermal').textContent = kpis.thermal_efficiency.toFixed(2);
        document.getElementById('kpi-fuel').textContent = kpis.fuel_efficiency.toFixed(2);
        document.getElementById('kpi-excess-air').textContent = kpis.excess_air.toFixed(2);
        document.getElementById('kpi-ghg').textContent = kpis.ghg_rate.toFixed(2);
    }

    /**
     * Update result tables
     */
    updateTables(results) {
        // Fuel data table
        const fuelDataTable = document.getElementById('table-fuel-data');
        fuelDataTable.innerHTML = Object.entries(results.fuel_data)
            .map(([key, value]) => `
                <tr>
                    <td>${key.replace(/_/g, ' ')}</td>
                    <td>${value.toFixed(2)}</td>
                    <td>-</td>
                </tr>
            `).join('');

        // Performance data table
        const perfDataTable = document.getElementById('table-performance-data');
        perfDataTable.innerHTML = Object.entries(results.performance)
            .map(([key, value]) => `
                <tr>
                    <td>${key.replace(/_/g, ' ')}</td>
                    <td>${value.toFixed(2)}</td>
                    <td>-</td>
                </tr>
            `).join('');
    }

    /**
     * Show calculation loading state
     */
    showCalculationLoading() {
        const btn = document.getElementById('calculate-btn');
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Calculating...';
    }

    /**
     * Hide calculation loading state
     */
    hideCalculationLoading() {
        const btn = document.getElementById('calculate-btn');
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-calculator"></i> Calculate';
    }

    /**
     * Show validation errors
     */
    showValidationErrors(errors) {
        console.error('Validation errors:', errors);
        this.showNotification('Please fix validation errors', 'error');
    }

    /**
     * Show error message
     */
    showError(message) {
        this.showNotification(message, 'error');
    }

    /**
     * Show notification
     */
    showNotification(message, type = 'info') {
        // TODO: Implement toast notification system
        console.log(`[${type.toUpperCase()}]`, message);
        alert(`${type.toUpperCase()}: ${message}`);
    }

    /**
     * Scroll to results section
     */
    scrollToResults() {
        this.resultsContainer.scrollIntoView({ behavior: 'smooth' });
    }
}
