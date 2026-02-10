/**
 * Heater Calculation Engine
 * Core calculation engine for heater efficiency calculations
 * Translates and executes 406 formulas in correct dependency order
 */

import { OUTPUT_SPECS, ROW_TO_INPUT, ROW_TO_OUTPUT } from './formula-specs.js';
import { translateFormula, validateFormula } from './translator.js';
import { getCalculationOrder, buildRowToSpecMap, getDependencyStatistics } from './dependency-resolver.js';

export class HeaterEngine {
    constructor() {
        console.log('🔥 HeaterEngine: Initializing...');

        // Build row to spec mapping
        this.rowToSpec = buildRowToSpecMap(OUTPUT_SPECS);

        // Calculate dependency order (do this once at initialization)
        console.log('📊 HeaterEngine: Calculating dependency order...');
        this.calculationOrder = getCalculationOrder(OUTPUT_SPECS, this.rowToSpec);

        console.log(`✅ HeaterEngine: Ready with ${OUTPUT_SPECS.length} formulas`);
        console.log(`   Calculation order: ${this.calculationOrder.length} specs sorted`);

        // Debug: Print dependency statistics
        const stats = getDependencyStatistics(OUTPUT_SPECS, this.rowToSpec);
        console.log('📈 Dependency Statistics:', {
            totalFormulas: stats.totalFormulas,
            avgDeps: stats.averageDependencies,
            maxDeps: stats.maxDependencies,
            maxDepth: stats.maxDepth,
            leafNodes: stats.leafNodeCount
        });

        // Storage for current calculation
        this.inputValues = {};
        this.outputValues = {};
        this.errors = {};
    }

    /**
     * Validate input values
     * @param {Object} inputs - Input parameters
     * @returns {Object} - Validation result { valid: boolean, errors: Array }
     */
    validateInputs(inputs) {
        const errors = [];

        // Check for required inputs (you can customize this)
        const requiredInputs = [
            'fuel_gas_flow_corrected',
            'fuel_gas_temp',
            'air_temperature',
            'o2_analyzer',
            'stack_temp'
        ];

        requiredInputs.forEach(name => {
            if (inputs[name] === undefined || inputs[name] === null || inputs[name] === '') {
                errors.push(`Missing required input: ${name}`);
            }
        });

        // Check for valid numbers
        Object.entries(inputs).forEach(([name, value]) => {
            if (value !== '' && value !== null && value !== undefined) {
                const num = parseFloat(value);
                if (isNaN(num)) {
                    errors.push(`Invalid number for ${name}: ${value}`);
                }
            }
        });

        return {
            valid: errors.length === 0,
            errors
        };
    }

    /**
     * Perform heater efficiency calculations
     * @param {Object} inputs - Input parameters (43 fields)
     * @returns {Object} - Calculation results (406 outputs + metadata)
     */
    calculate(inputs) {
        console.log('🔄 HeaterEngine: Starting calculation...');
        const startTime = performance.now();

        // Store inputs
        this.inputValues = { ...inputs };
        this.outputValues = {};
        this.errors = {};

        // Cell reference resolver
        const v = (row) => {
            // Check if it's an input row
            if (ROW_TO_INPUT[row]) {
                const name = ROW_TO_INPUT[row];
                const val = this.inputValues[name];

                // Return 0 if undefined/null (prevents string concatenation in math operations)
                if (val === undefined || val === null || val === '') {
                    return 0;
                }

                return parseFloat(val);
            }

            // Check if it's an output row
            if (ROW_TO_OUTPUT[row]) {
                const name = ROW_TO_OUTPUT[row];

                // If already computed, return it
                if (this.outputValues[name] !== undefined) {
                    return this.outputValues[name];
                }

                // Fallback to snapshot (shouldn't happen with correct order)
                const spec = this.rowToSpec[row];
                if (spec && spec.computed_snapshot !== null) {
                    console.warn(`⚠️ Using snapshot for ${name} (row ${row})`);
                    return spec.computed_snapshot;
                }

                console.error(`❌ No value for row ${row} (${name})`);
                return 0;
            }

            throw new Error(`No mapping for row ${row}`);
        };

        // Calculate each formula in dependency order
        let successCount = 0;
        let errorCount = 0;

        this.calculationOrder.forEach((spec, index) => {
            let value = null;

            try {
                // Special case: Row 503 (complex nested conditionals with LOG10)
                if (spec.row === 503) {
                    const c502 = v(502);
                    if (c502 < 1.1) {
                        value = 279 * Math.pow(c502, 0.0363);
                    } else {
                        value = 43.442 * Math.pow(Math.log10(c502), 2) +
                                13.516 * Math.log10(c502) + 277.8;
                    }
                } else {
                    // Translate Excel formula to JavaScript
                    const translated = translateFormula(spec.excel_formula);

                    if (translated) {
                        // Validate translated formula
                        if (!validateFormula(translated)) {
                            throw new Error(`Invalid translated formula: ${translated}`);
                        }

                        // Evaluate the formula
                        // Note: Using eval here is safe because:
                        // 1. Input is from our own formula specs (not user input)
                        // 2. Translation function sanitizes the formula
                        // 3. Only has access to v() function and Math object
                        value = eval(translated);

                        // Convert empty strings to 0 (Excel behavior in math context)
                        if (value === '' || value === null || value === undefined) {
                            value = 0;
                        }

                        // Convert string numbers to actual numbers
                        if (typeof value === 'string' && !isNaN(parseFloat(value))) {
                            value = parseFloat(value);
                        }

                        successCount++;
                    } else {
                        // No formula, use snapshot
                        value = spec.computed_snapshot;
                    }
                }
            } catch (error) {
                // Log error and fallback to snapshot
                console.error(`❌ Error calculating ${spec.name} (row ${spec.row}):`, error.message);
                this.errors[spec.name] = error.message;
                value = spec.computed_snapshot;
                errorCount++;
            }

            // Final cleanup: ensure value is a number
            if (typeof value === 'string') {
                // Try to parse as number
                const parsed = parseFloat(value);
                value = isNaN(parsed) ? 0 : parsed;
            }

            // Store the result
            this.outputValues[spec.name] = value;

            // Debug: Log progress every 50 formulas
            if ((index + 1) % 50 === 0) {
                console.log(`   Progress: ${index + 1}/${this.calculationOrder.length} formulas calculated`);
            }
        });

        const endTime = performance.now();
        const duration = (endTime - startTime).toFixed(2);

        console.log(`✅ HeaterEngine: Calculation complete in ${duration}ms`);
        console.log(`   Successful: ${successCount}, Errors: ${errorCount}, Total: ${this.calculationOrder.length}`);

        if (errorCount > 0) {
            console.warn(`⚠️ ${errorCount} formulas failed and used snapshots`);
            console.warn('   Errors:', Object.keys(this.errors).slice(0, 5).join(', '), '...');
        }

        // Return results in organized structure
        return this.formatResults();
    }

    /**
     * Format calculation results for UI display
     * @returns {Object} - Organized results
     */
    formatResults() {
        // Extract KPIs for dashboard
        const kpis = {
            thermal_efficiency: this.outputValues.thermal_efficiency || 0,
            fuel_efficiency: this.outputValues.fuel_efficiency || 0,
            excess_air: this.outputValues.excess_air || 0,
            ghg_rate: this.outputValues.ghg_rate || 0
        };

        // Extract fuel data
        const fuelData = {
            molecular_weight: this.outputValues.molecular_weight || 0,
            lower_heating_value: this.outputValues.lower_heating_value || 0,
            lower_heating_value_nm3: this.outputValues.lower_heating_value_nm3 || 0,
            flue_gas_acid_dewpoint: this.outputValues.flue_gas_acid_dewpoint || 0,
            'ghg_Ton CO2/Kg Fuel': this.outputValues['ghg_Ton CO2/Kg Fuel'] || 0,
            'ghg_Ton CO2/Nm3 Fuel': this.outputValues['ghg_Ton CO2/Nm3 Fuel'] || 0,
            'ghg_Ton CO2/Gcal Fuel': this.outputValues['ghg_Ton CO2/Gcal Fuel'] || 0
        };

        // Extract performance data
        const performance = {
            heater_librated_heat: this.outputValues.heater_librated_heat || 0,
            absorbed_duty: this.outputValues.absorbed_duty || 0,
            radiant_duty: this.outputValues.radiant_duty || 0,
            convection_duty: this.outputValues.convection_duty || 0,
            flue_gas_flow: this.outputValues.flue_gas_flow || 0
        };

        // Prepare chart data
        const charts = {
            performance: [
                { name: 'Thermal Efficiency', actual: kpis.thermal_efficiency, design: 87.0 },
                { name: 'Fuel Efficiency', actual: kpis.fuel_efficiency, design: 87.5 }
            ],
            energy_balance: this.calculateEnergyBalance()
        };

        return {
            kpis,
            fuel_data: fuelData,
            performance,
            charts,
            all_outputs: this.outputValues,
            errors: this.errors,
            metadata: {
                total_formulas: this.calculationOrder.length,
                error_count: Object.keys(this.errors).length,
                success_rate: ((this.calculationOrder.length - Object.keys(this.errors).length) / this.calculationOrder.length * 100).toFixed(2) + '%'
            }
        };
    }

    /**
     * Calculate energy balance breakdown for chart
     * @returns {Array} - Energy balance data
     */
    calculateEnergyBalance() {
        const absorbed = this.outputValues.absorbed_duty || 0;
        const liberated = this.outputValues.heater_librated_heat || 0;

        if (liberated === 0) {
            return [
                { name: 'Absorbed', value: 0 },
                { name: 'Stack Loss', value: 0 },
                { name: 'Radiation', value: 0 },
                { name: 'Other', value: 0 }
            ];
        }

        const absorbedPercent = (absorbed / liberated * 100);
        const stackLoss = 100 - this.outputValues.thermal_efficiency || 13.0;
        const radiation = parseFloat(this.inputValues.radiation_loss) || 1.5;
        const other = 100 - absorbedPercent - stackLoss - radiation;

        return [
            { name: 'Absorbed', value: absorbedPercent.toFixed(1) },
            { name: 'Stack Loss', value: stackLoss.toFixed(1) },
            { name: 'Radiation', value: radiation.toFixed(1) },
            { name: 'Other', value: other.toFixed(1) }
        ];
    }

    /**
     * Get a specific output value
     * @param {string} name - Output name
     * @returns {number|null} - Output value
     */
    getOutput(name) {
        return this.outputValues[name] !== undefined ? this.outputValues[name] : null;
    }

    /**
     * Get all outputs organized by section
     * @returns {Object} - Outputs grouped by section
     */
    getOutputsBySection() {
        const sections = {};

        OUTPUT_SPECS.forEach(spec => {
            const section = spec.section || 'Other';
            if (!sections[section]) {
                sections[section] = [];
            }

            sections[section].push({
                name: spec.name,
                desc: spec.desc,
                uom: spec.uom,
                value: this.outputValues[spec.name],
                error: this.errors[spec.name]
            });
        });

        return sections;
    }
}
