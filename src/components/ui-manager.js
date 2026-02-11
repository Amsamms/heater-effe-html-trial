/**
 * UI Manager - Handles all UI interactions and rendering
 * Updated for Maxton template with ApexCharts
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
        this.performanceChart = null;
        this.energyChart = null;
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

        // Create fire particles
        this.createFireParticles();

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
     * Generate input fields from metadata into the new card structure
     */
    generateInputFields() {
        INPUT_METADATA.forEach(field => {
            const container = document.getElementById(`fields-${field.section}`);
            if (!container) return;

            const fieldDiv = document.createElement('div');
            fieldDiv.className = 'heater-input-field';
            fieldDiv.innerHTML = `
                <label for="${field.name}">
                    <span title="${field.description}">${field.label}</span>
                    ${field.unit ? `<span class="input-unit">${field.unit}</span>` : ''}
                </label>
                <input
                    type="number"
                    id="${field.name}"
                    name="${field.name}"
                    class="form-control form-control-sm"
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
     * Create fire particle elements for background animation
     */
    createFireParticles() {
        const container = document.getElementById('fire-particles');
        if (!container) return;

        const particleCount = 15;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'fire-particle';
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.animationDelay = `${Math.random() * 4}s`;
            particle.style.animationDuration = `${3 + Math.random() * 3}s`;
            container.appendChild(particle);
        }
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

        // Update charts (ApexCharts)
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
            if (!el) return;
            el.textContent = value.toFixed(2);
            // Add a brief highlight animation
            const card = el.closest('.kpi-card');
            if (card) {
                card.classList.add('kpi-updated');
                setTimeout(() => card.classList.remove('kpi-updated'), 600);
            }
        });
    }

    /**
     * Update ApexCharts
     */
    updateCharts(chartsData, kpis) {
        try {
            // Check if ApexCharts is loaded globally
            if (typeof ApexCharts === 'undefined') {
                console.warn('ApexCharts not loaded, skipping charts');
                return;
            }

            this.renderPerformanceChart(chartsData.performance, kpis);
            this.renderEnergyBalanceChart(chartsData.energy_balance);

        } catch (error) {
            console.warn('Chart rendering error:', error.message);
        }
    }

    /**
     * Render performance comparison bar chart with ApexCharts
     */
    renderPerformanceChart(performanceData, kpis) {
        const chartEl = document.getElementById('chart-performance');
        if (!chartEl) return;

        const categories = ['Thermal Eff.', 'Fuel Eff.', 'Excess Air', 'GHG Rate'];
        const actualValues = [
            parseFloat(kpis.thermal_efficiency.toFixed(2)),
            parseFloat(kpis.fuel_efficiency.toFixed(2)),
            parseFloat(kpis.excess_air.toFixed(2)),
            parseFloat(kpis.ghg_rate.toFixed(2))
        ];
        const designValues = [87.0, 87.5, 20.0, 1.8];

        const options = {
            series: [
                {
                    name: 'Actual',
                    data: actualValues
                },
                {
                    name: 'Design',
                    data: designValues
                }
            ],
            chart: {
                type: 'bar',
                height: 300,
                toolbar: { show: false },
                background: 'transparent',
                fontFamily: 'Noto Sans, sans-serif'
            },
            plotOptions: {
                bar: {
                    horizontal: false,
                    columnWidth: '50%',
                    borderRadius: 6,
                    borderRadiusApplication: 'end'
                }
            },
            dataLabels: {
                enabled: true,
                style: {
                    fontSize: '11px',
                    fontWeight: 600,
                    colors: ['#e6edf3']
                },
                offsetY: -5
            },
            colors: ['#ff6b35', 'rgba(255,255,255,0.15)'],
            stroke: {
                show: true,
                width: 1,
                colors: ['transparent']
            },
            xaxis: {
                categories: categories,
                labels: {
                    style: {
                        colors: '#8b949e',
                        fontSize: '11px'
                    }
                }
            },
            yaxis: {
                labels: {
                    style: {
                        colors: '#8b949e',
                        fontSize: '11px'
                    }
                }
            },
            fill: {
                type: 'gradient',
                gradient: {
                    shade: 'dark',
                    type: 'vertical',
                    shadeIntensity: 0.3,
                    gradientToColors: ['#ff4500'],
                    inverseColors: false,
                    opacityFrom: 1,
                    opacityTo: 0.8,
                    stops: [0, 100]
                }
            },
            grid: {
                borderColor: 'rgba(255,255,255,0.05)',
                strokeDashArray: 3
            },
            legend: {
                position: 'top',
                horizontalAlign: 'right',
                labels: {
                    colors: '#8b949e'
                },
                markers: {
                    size: 8,
                    shape: 'circle'
                }
            },
            tooltip: {
                theme: 'dark',
                y: {
                    formatter: (val) => val.toFixed(2)
                }
            },
            theme: {
                mode: 'dark'
            }
        };

        // Destroy existing chart if any
        if (this.performanceChart) {
            this.performanceChart.destroy();
        }

        this.performanceChart = new ApexCharts(chartEl, options);
        this.performanceChart.render();
    }

    /**
     * Render energy balance donut chart with ApexCharts
     */
    renderEnergyBalanceChart(energyData) {
        const chartEl = document.getElementById('chart-energy-balance');
        if (!chartEl) return;

        const labels = energyData.map(d => d.name);
        const values = energyData.map(d => parseFloat(d.value));

        const options = {
            series: values,
            chart: {
                type: 'donut',
                height: 300,
                background: 'transparent',
                fontFamily: 'Noto Sans, sans-serif'
            },
            labels: labels,
            colors: ['#ff6b35', '#ef5350', '#ffa726', '#66bb6a'],
            stroke: {
                width: 2,
                colors: ['#0d1117']
            },
            plotOptions: {
                pie: {
                    donut: {
                        size: '60%',
                        labels: {
                            show: true,
                            name: {
                                show: true,
                                fontSize: '14px',
                                color: '#e6edf3'
                            },
                            value: {
                                show: true,
                                fontSize: '22px',
                                fontWeight: 700,
                                color: '#ff6b35',
                                formatter: (val) => parseFloat(val).toFixed(1) + '%'
                            },
                            total: {
                                show: true,
                                label: 'Energy',
                                fontSize: '12px',
                                color: '#8b949e',
                                formatter: () => 'Balance'
                            }
                        }
                    }
                }
            },
            dataLabels: {
                enabled: true,
                formatter: (val) => val.toFixed(1) + '%',
                style: {
                    fontSize: '12px',
                    fontWeight: 600,
                    colors: ['#e6edf3']
                },
                dropShadow: {
                    enabled: true,
                    top: 1,
                    left: 1,
                    blur: 3,
                    opacity: 0.5
                }
            },
            legend: {
                position: 'bottom',
                horizontalAlign: 'center',
                labels: {
                    colors: '#8b949e'
                },
                markers: {
                    size: 8,
                    shape: 'circle'
                }
            },
            tooltip: {
                theme: 'dark',
                y: {
                    formatter: (val) => val.toFixed(1) + '%'
                }
            },
            theme: {
                mode: 'dark'
            }
        };

        // Destroy existing chart if any
        if (this.energyChart) {
            this.energyChart.destroy();
        }

        this.energyChart = new ApexCharts(chartEl, options);
        this.energyChart.render();
    }

    /**
     * Update result tables with proper labels and units
     */
    updateTables(results) {
        // Fuel data table
        const fuelDataTable = document.getElementById('table-fuel-data');
        if (fuelDataTable) {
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
        }

        // Performance data table
        const perfDataTable = document.getElementById('table-performance-data');
        if (perfDataTable) {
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
        if (btn) {
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i> Calculating...';
        }
        const btnMobile = document.getElementById('calculate-btn-mobile');
        if (btnMobile) {
            btnMobile.disabled = true;
            btnMobile.innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i> Calculating...';
        }
    }

    /**
     * Hide calculation loading state
     */
    hideCalculationLoading() {
        const btn = document.getElementById('calculate-btn');
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = '<i class="fas fa-calculator me-1"></i> Calculate';
        }
        const btnMobile = document.getElementById('calculate-btn-mobile');
        if (btnMobile) {
            btnMobile.disabled = false;
            btnMobile.innerHTML = '<i class="fas fa-calculator me-1"></i> Calculate';
        }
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
        toast.className = `toast-notification toast-${type}`;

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
        const resultsContent = document.getElementById('results-content');
        if (resultsContent) {
            resultsContent.scrollIntoView({ behavior: 'smooth' });
        }
    }
}
