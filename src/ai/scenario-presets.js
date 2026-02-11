/**
 * Scenario Presets
 * 7 predefined input sets for common heater operating conditions
 * Each spreads from DEFAULT_INPUTS with targeted overrides
 */

import { DEFAULT_INPUTS } from '../data/defaults.js';

export const SCENARIOS = {
    design_baseline: {
        name: 'Design Baseline',
        description: 'Standard design operating conditions. This represents the heater operating at its intended design parameters with typical fuel gas composition.',
        inputs: { ...DEFAULT_INPUTS },
    },

    high_efficiency: {
        name: 'High Efficiency',
        description: 'Optimized parameters targeting maximum thermal efficiency: lower excess air (2.5% O2), lower stack temperature (180C), and higher fuel flow for better heat transfer.',
        inputs: {
            ...DEFAULT_INPUTS,
            fuel_gas_flow_corrected: 900.0,
            o2_analyzer: 2.5,
            stack_temp: 180.0,
            air_temperature: 30.0,
            arch_temp_bwt: 530.0,
            flue_gas_o2_analyzer: 3.0,
            flue_gas_temp: 180.0,
            radiation_loss: 1.2,
        },
    },

    low_efficiency: {
        name: 'Low Efficiency',
        description: 'Degraded operating conditions with high excess air (6% O2), elevated stack temperature (280C), and significant radiation losses. Represents a heater needing maintenance.',
        inputs: {
            ...DEFAULT_INPUTS,
            fuel_gas_flow_corrected: 950.0,
            o2_analyzer: 6.0,
            stack_temp: 280.0,
            arch_temp_bwt: 480.0,
            max_skin_coils_temp: 570.0,
            avg_skin_coils_temp: 510.0,
            flue_gas_o2_analyzer: 7.0,
            flue_gas_temp: 280.0,
            radiation_loss: 2.5,
        },
    },

    stress_test: {
        name: 'Stress Test',
        description: 'Extreme operating parameters near equipment limits: very high fuel flow (1200 Nm3/h), maximum skin temperatures, and elevated stack temperature. Use for limit analysis.',
        inputs: {
            ...DEFAULT_INPUTS,
            fuel_gas_flow_corrected: 1200.0,
            fuel_gas_temp: 40.0,
            air_temperature: 45.0,
            o2_analyzer: 2.0,
            stack_temp: 300.0,
            arch_temp_bwt: 600.0,
            burner_pressure: 4.5,
            min_skin_coils_temp: 480.0,
            max_skin_coils_temp: 600.0,
            avg_skin_coils_temp: 540.0,
            flue_gas_o2_analyzer: 2.5,
            flue_gas_temp: 300.0,
            radiation_loss: 2.0,
        },
    },

    optimal: {
        name: 'Optimal Efficiency',
        description: 'Best achievable efficiency with realistic constraints: precisely controlled excess air (2.8% O2), well-maintained insulation (1.0% radiation loss), and moderate stack temperature (170C).',
        inputs: {
            ...DEFAULT_INPUTS,
            fuel_gas_flow_corrected: 850.0,
            o2_analyzer: 2.8,
            stack_temp: 170.0,
            air_temperature: 25.0,
            arch_temp_bwt: 520.0,
            min_skin_coils_temp: 420.0,
            max_skin_coils_temp: 540.0,
            avg_skin_coils_temp: 480.0,
            flue_gas_o2_analyzer: 3.3,
            flue_gas_temp: 170.0,
            radiation_loss: 1.0,
        },
    },

    high_excess_air: {
        name: 'High Excess Air',
        description: 'Operating with excessive combustion air (5.5% O2). Common when dampers are over-opened or air registers are poorly adjusted. Wastes energy heating unnecessary air.',
        inputs: {
            ...DEFAULT_INPUTS,
            o2_analyzer: 5.5,
            stack_temp: 250.0,
            flue_gas_o2_analyzer: 6.5,
            flue_gas_temp: 250.0,
        },
    },

    rich_fuel: {
        name: 'Rich Fuel (Heavy Hydrocarbons)',
        description: 'Fuel gas with higher C2-C6 content and lower methane. This occurs when refinery off-gas streams are mixed with natural gas, increasing heating value and molecular weight.',
        inputs: {
            ...DEFAULT_INPUTS,
            c1: 72.0,
            c2: 12.0,
            c3: 8.0,
            i_c4: 2.5,
            n_c4: 2.0,
            c5: 1.5,
            c6: 1.0,
            n2: 0.5,
            co2: 0.5,
            fuel_gas_flow_corrected: 700.0,
        },
    },
};

/**
 * Get a scenario by key
 * @param {string} key - Scenario key
 * @returns {Object|null} Scenario object or null
 */
export function getScenario(key) {
    return SCENARIOS[key] || null;
}

/**
 * List all available scenarios
 * @returns {Array<{key, name, description}>}
 */
export function listScenarios() {
    return Object.entries(SCENARIOS).map(([key, scenario]) => ({
        key,
        name: scenario.name,
        description: scenario.description,
    }));
}
