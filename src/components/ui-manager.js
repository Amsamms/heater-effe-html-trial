/**
 * UI Manager - Handles all UI interactions and rendering
 */

import { INPUT_METADATA, DEFAULT_INPUTS } from '../data/defaults.js';

// Unit mappings for fuel data and performance tables
const FUEL_DATA_UNITS = {
    molecular_weight: 'Kg/Kg mole',
    lower_heating_value: 'Kcal/Kg',
    lower_heating_value_nm3: 'Kcal/Nm\u00B3',
    flue_gas_acid_dewpoint: '\u00B0C',
    'ghg_Ton CO2/Kg Fuel': 'Ton CO\u2082/Kg Fuel',
    'ghg_Ton CO2/Nm3 Fuel': 'Ton CO\u2082/Nm\u00B3 Fuel',
    'ghg_Ton CO2/Gcal Fuel': 'Ton CO\u2082/Gcal Fuel'
};

const FUEL_DATA_LABELS = {
    molecular_weight: 'Molecular Weight',
    lower_heating_value: 'Lower Heating Value (LHV)',
    lower_heating_value_nm3: 'LHV per Nm\u00B3',
    flue_gas_acid_dewpoint: 'Flue Gas Acid Dewpoint',
    'ghg_Ton CO2/Kg Fuel': 'GHG (per Kg Fuel)',
    'ghg_Ton CO2/Nm3 Fuel': 'GHG (per Nm\u00B3 Fuel)',
    'ghg_Ton CO2/Gcal Fuel': 'GHG (per Gcal Fuel)'
};

const PERFORMANCE_UNITS = {
    heater_librated_heat: 'Gcal/h',
    absorbed_duty: 'Gcal/h',
    radiant_duty: 'Gcal/h',
    convection_duty: 'Gcal/h',
    flue_gas_flow: 'Nm\u00B3/h'
};

const PERFORMANCE_LABELS = {
    heater_librated_heat: 'Heater Liberated Heat',
    absorbed_duty: 'Absorbed Duty',
    radiant_duty: 'Radiant Duty',
    convection_duty: 'Convection Duty',
    flue_gas_flow: 'Flue Gas Flow'
};

export class UIManager {
    constructor() {
        this.form = null;
        this.resultsContainer = null;
        this.toastContainer = null;
    }

    /**
     * Initialize UI components
     */
    async initialize() {
        console.log('UIManager: Initializing...');

        this.form = document.getElementById('heater-input-form');
        this.resultsContainer = document.getElementById('results');

        // Create toast container
        this.createToastContainer();

        // Generate input fields
        this.generateInputFields();

        console.log('UIManager: Initialized');
    }

    /**
     * Create toast notification container
     */
    createToastContainer() {
        this.toastContainer = document.createElement('div');
        this.toastContainer.id = 'toast-container';
        this.toastContainer.className = 'toast-container';
        document.body.appendChild(this.toastContainer);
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

        // Update KPI cards with animation
        this.updateKPIs(results.kpis);

        // Update charts
        this.updateCharts(results.charts, results.kpis);

        // Update tables
        this.updateTables(results);

        // Show success notification
        this.showNotification(
            `Calculation complete: ${results.metadata.total_formulas} formulas (${results.metadata.success_rate} success)`,
            'success'
        );
    }

    /**
     * Update KPI cards
     */
    updateKPIs(kpis) {
        const kpiElements = {
            'kpi-thermal': kpis.thermal_efficiency,
            'kpi-fuel': kpis.fuel_efficiency,
            'kpi-excess-air': kpis.excess_air,
            'kpi-ghg': kpis.ghg_rate
        };

        Object.entries(kpiElements).forEach(([id, value]) => {
            const el = document.getElementById(id);
            el.textContent = value.toFixed(2);
            // Add a brief highlight animation
            el.closest('.kpi-card').classList.add('kpi-updated');
            setTimeout(() => el.closest('.kpi-card').classList.remove('kpi-updated'), 600);
        });
    }

    /**
     * Update Plotly.js charts
     */
    async updateCharts(chartsData, kpis) {
        try {
            const Plotly = await import('plotly.js-dist-min');

            // Performance comparison bar chart
            this.renderPerformanceChart(Plotly.default, chartsData.performance, kpis);

            // Energy balance pie/donut chart
            this.renderEnergyBalanceChart(Plotly.default, chartsData.energy_balance);

        } catch (error) {
            console.warn('Plotly.js not available, skipping charts:', error.message);
        }
    }

    /**
     * Render performance comparison bar chart
     */
    renderPerformanceChart(Plotly, performanceData, kpis) {
        const chartEl = document.getElementById('chart-performance');

        const categories = ['Thermal Eff.', 'Fuel Eff.', 'Excess Air', 'GHG Rate'];
        const actualValues = [
            kpis.thermal_efficiency,
            kpis.fuel_efficiency,
            kpis.excess_air,
            kpis.ghg_rate
        ];
        const designValues = [87.0, 87.5, 20.0, 1.8];

        const traces = [
            {
                x: categories,
                y: actualValues,
                name: 'Actual',
                type: 'bar',
                marker: {
                    color: ['#ff6b6b', '#4fc3f7', '#81c784', '#ba68c8'],
                    line: { width: 1, color: 'rgba(255,255,255,0.3)' }
                },
                text: actualValues.map(v => v.toFixed(2)),
                textposition: 'outside',
                textfont: { color: '#eaeaea', size: 12 }
            },
            {
                x: categories,
                y: designValues,
                name: 'Design',
                type: 'bar',
                marker: {
                    color: 'rgba(255,255,255,0.15)',
                    line: { width: 1, color: 'rgba(255,255,255,0.3)' }
                },
                text: designValues.map(v => v.toFixed(1)),
                textposition: 'outside',
                textfont: { color: '#b0bec5', size: 11 }
            }
        ];

        const layout = {
            barmode: 'group',
            paper_bgcolor: 'transparent',
            plot_bgcolor: 'transparent',
            font: { color: '#b0bec5', family: 'Roboto, sans-serif' },
            margin: { t: 30, b: 50, l: 50, r: 20 },
            legend: {
                orientation: 'h',
                y: -0.15,
                font: { size: 11 }
            },
            yaxis: {
                gridcolor: 'rgba(79, 195, 247, 0.1)',
                zerolinecolor: 'rgba(79, 195, 247, 0.2)'
            },
            xaxis: {
                tickfont: { size: 11 }
            }
        };

        Plotly.newPlot(chartEl, traces, layout, {
            responsive: true,
            displayModeBar: false
        });
    }

    /**
     * Render energy balance donut chart
     */
    renderEnergyBalanceChart(Plotly, energyData) {
        const chartEl = document.getElementById('chart-energy-balance');

        const labels = energyData.map(d => d.name);
        const values = energyData.map(d => parseFloat(d.value));
        const colors = ['#4fc3f7', '#ff6b6b', '#ffb74d', '#81c784'];

        const trace = {
            labels,
            values,
            type: 'pie',
            hole: 0.5,
            marker: {
                colors,
                line: { width: 2, color: '#1a1a2e' }
            },
            textinfo: 'label+percent',
            textfont: { color: '#eaeaea', size: 12 },
            hoverinfo: 'label+value+percent',
            direction: 'clockwise',
            sort: false
        };

        const layout = {
            paper_bgcolor: 'transparent',
            font: { color: '#b0bec5', family: 'Roboto, sans-serif' },
            margin: { t: 20, b: 20, l: 20, r: 20 },
            showlegend: true,
            legend: {
                orientation: 'h',
                y: -0.1,
                font: { size: 11 }
            },
            annotations: [{
                text: 'Energy<br>Balance',
                showarrow: false,
                font: { size: 14, color: '#4fc3f7' }
            }]
        };

        Plotly.newPlot(chartEl, [trace], layout, {
            responsive: true,
            displayModeBar: false
        });
    }

    /**
     * Update result tables with proper labels and units
     */
    updateTables(results) {
        // Fuel data table
        const fuelDataTable = document.getElementById('table-fuel-data');
        fuelDataTable.innerHTML = Object.entries(results.fuel_data)
            .map(([key, value]) => {
                const label = FUEL_DATA_LABELS[key] || key.replace(/_/g, ' ');
                const unit = FUEL_DATA_UNITS[key] || '-';
                const formatted = typeof value === 'number' ? this.formatNumber(value) : value;
                return `
                    <tr>
                        <td>${label}</td>
                        <td>${formatted}</td>
                        <td>${unit}</td>
                    </tr>
                `;
            }).join('');

        // Performance data table
        const perfDataTable = document.getElementById('table-performance-data');
        perfDataTable.innerHTML = Object.entries(results.performance)
            .map(([key, value]) => {
                const label = PERFORMANCE_LABELS[key] || key.replace(/_/g, ' ');
                const unit = PERFORMANCE_UNITS[key] || '-';
                const formatted = typeof value === 'number' ? this.formatNumber(value) : value;
                return `
                    <tr>
                        <td>${label}</td>
                        <td>${formatted}</td>
                        <td>${unit}</td>
                    </tr>
                `;
            }).join('');
    }

    /**
     * Format numbers with appropriate precision
     */
    formatNumber(value) {
        if (value === 0) return '0.00';
        if (Math.abs(value) >= 1000) return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        if (Math.abs(value) >= 1) return value.toFixed(2);
        if (Math.abs(value) >= 0.01) return value.toFixed(4);
        return value.toExponential(3);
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
        errors.forEach(err => this.showNotification(err, 'error'));
    }

    /**
     * Show error message
     */
    showError(message) {
        this.showNotification(message, 'error');
    }

    /**
     * Show toast notification
     */
    showNotification(message, type = 'info') {
        console.log(`[${type.toUpperCase()}]`, message);

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;

        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };

        toast.innerHTML = `
            <i class="fas ${icons[type] || icons.info}"></i>
            <span>${message}</span>
        `;

        this.toastContainer.appendChild(toast);

        // Trigger entrance animation
        requestAnimationFrame(() => toast.classList.add('toast-visible'));

        // Auto-remove after 4 seconds
        setTimeout(() => {
            toast.classList.remove('toast-visible');
            toast.addEventListener('transitionend', () => toast.remove());
        }, 4000);
    }

    /**
     * Scroll to results section
     */
    scrollToResults() {
        this.resultsContainer.scrollIntoView({ behavior: 'smooth' });
    }
}
