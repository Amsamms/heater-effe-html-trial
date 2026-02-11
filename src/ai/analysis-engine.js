/**
 * Analysis Engine
 * What-if analysis, sensitivity analysis, and anomaly detection
 * Works with the HeaterEngine to perform comparative calculations
 */

export class AnalysisEngine {
    constructor(heaterEngine) {
        this.engine = heaterEngine;
    }

    /**
     * What-if analysis: change one parameter, compare before/after
     * @param {Object} currentInputs - Current input values
     * @param {string} paramName - Parameter to change
     * @param {number} newValue - New value for the parameter
     * @returns {Object} Comparison results
     */
    whatIf(currentInputs, paramName, newValue) {
        // Calculate with current inputs
        const baseline = this.engine.calculate({ ...currentInputs });

        // Calculate with modified input
        const modified = this.engine.calculate({ ...currentInputs, [paramName]: newValue });

        const compare = (key) => {
            const base = baseline.kpis[key] || 0;
            const mod = modified.kpis[key] || 0;
            const diff = mod - base;
            const pctChange = base !== 0 ? (diff / base) * 100 : 0;
            return { baseline: base, modified: mod, diff, pctChange };
        };

        return {
            parameter: paramName,
            oldValue: currentInputs[paramName],
            newValue,
            kpis: {
                thermal_efficiency: compare('thermal_efficiency'),
                fuel_efficiency: compare('fuel_efficiency'),
                excess_air: compare('excess_air'),
                ghg_rate: compare('ghg_rate'),
            },
            performance: {
                heater_librated_heat: {
                    baseline: baseline.performance.heater_librated_heat,
                    modified: modified.performance.heater_librated_heat,
                    diff: modified.performance.heater_librated_heat - baseline.performance.heater_librated_heat,
                },
                absorbed_duty: {
                    baseline: baseline.performance.absorbed_duty,
                    modified: modified.performance.absorbed_duty,
                    diff: modified.performance.absorbed_duty - baseline.performance.absorbed_duty,
                },
            },
        };
    }

    /**
     * Sensitivity analysis: test multiple parameters, rank by impact
     * @param {Object} currentInputs - Current input values
     * @param {number} perturbation - Percentage change to apply (default 10)
     * @returns {Array} Parameters ranked by impact on thermal efficiency
     */
    sensitivity(currentInputs, perturbation = 10) {
        const keyParams = [
            'o2_analyzer',
            'stack_temp',
            'fuel_gas_flow_corrected',
            'air_temperature',
            'radiation_loss',
            'fuel_gas_temp',
        ];

        const baseline = this.engine.calculate({ ...currentInputs });
        const baselineEff = baseline.kpis.thermal_efficiency;

        const results = keyParams.map((param) => {
            const currentVal = currentInputs[param] || 0;
            if (currentVal === 0) return { param, impact: 0, direction: 'n/a' };

            const perturbedVal = currentVal * (1 + perturbation / 100);
            const modified = this.engine.calculate({ ...currentInputs, [param]: perturbedVal });
            const modifiedEff = modified.kpis.thermal_efficiency;
            const impact = modifiedEff - baselineEff;

            return {
                param,
                currentValue: currentVal,
                perturbedValue: perturbedVal,
                baselineEfficiency: baselineEff,
                modifiedEfficiency: modifiedEff,
                impact,
                direction: impact > 0 ? 'increases' : impact < 0 ? 'decreases' : 'no change',
            };
        });

        // Sort by absolute impact (most impactful first)
        results.sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact));
        return results;
    }

    /**
     * Detect anomalies in current inputs and results
     * @param {Object} inputs - Current inputs
     * @param {Object} results - Current results
     * @returns {Array} List of anomaly objects
     */
    detectAnomalies(inputs, results) {
        const anomalies = [];

        // Check O2 analyzer range
        if (inputs.o2_analyzer > 6) {
            anomalies.push({
                severity: 'warning',
                field: 'o2_analyzer',
                message: `O2 analyzer reading of ${inputs.o2_analyzer}% is very high. Typical range is 2-5%. This indicates excessive combustion air, wasting energy.`,
            });
        } else if (inputs.o2_analyzer < 1.5) {
            anomalies.push({
                severity: 'warning',
                field: 'o2_analyzer',
                message: `O2 analyzer reading of ${inputs.o2_analyzer}% is dangerously low. Risk of incomplete combustion and CO formation.`,
            });
        }

        // Check stack temperature
        if (inputs.stack_temp > 300) {
            anomalies.push({
                severity: 'warning',
                field: 'stack_temp',
                message: `Stack temperature of ${inputs.stack_temp}C is very high. Consider cleaning convection section tubes or adding air preheater.`,
            });
        }

        // Check skin temperature spread
        const skinSpread = inputs.max_skin_coils_temp - inputs.min_skin_coils_temp;
        if (skinSpread > 150) {
            anomalies.push({
                severity: 'warning',
                field: 'max_skin_coils_temp',
                message: `Tube skin temperature spread of ${skinSpread}C is excessive (max-min). May indicate flame impingement or uneven flow distribution.`,
            });
        }

        // Check fuel composition total
        const fuelComps = ['c1', 'c2', 'c2_unsat', 'c3', 'c3_unsat', 'i_c4', 'n_c4', 'c4_unsat', 'c5', 'c6', 'n2', 'h2', 'O2_argon', 'co', 'co2', 'h2s'];
        const total = fuelComps.reduce((sum, key) => sum + (inputs[key] || 0), 0);
        if (Math.abs(total - 100) > 0.5) {
            anomalies.push({
                severity: 'info',
                field: 'c1',
                message: `Fuel gas composition sums to ${total.toFixed(2)}%, expected 100%. Please verify component percentages.`,
            });
        }

        // Check KPI results for anomalies
        if (results && results.kpis) {
            if (results.kpis.thermal_efficiency < 75) {
                anomalies.push({
                    severity: 'warning',
                    field: null,
                    message: `Thermal efficiency of ${results.kpis.thermal_efficiency.toFixed(1)}% is below 75%. Investigate for air leaks, fouling, or excessive losses.`,
                });
            }
            if (results.kpis.excess_air > 40) {
                anomalies.push({
                    severity: 'warning',
                    field: null,
                    message: `Excess air of ${results.kpis.excess_air.toFixed(1)}% is very high. Optimal range is typically 10-25%.`,
                });
            }
        }

        // Check draft pressure
        if (inputs.draft_pressure > 0) {
            anomalies.push({
                severity: 'info',
                field: 'draft_pressure',
                message: `Positive draft pressure (${inputs.draft_pressure} mmH2O) indicates pressurized firebox. Normal operation typically has negative draft (-1 to -5 mmH2O).`,
            });
        }

        return anomalies;
    }
}
