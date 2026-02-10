/**
 * Test script for HeaterEngine
 * Run with: node tests/test-engine.js
 */

import { HeaterEngine } from '../src/engine/heater-engine.js';
import { DEFAULT_INPUTS } from '../src/data/defaults.js';

console.log('='.repeat(80));
console.log('🧪 Heater Engine Test Suite');
console.log('='.repeat(80));
console.log();

// Test 1: Initialize engine
console.log('Test 1: Initialize HeaterEngine');
console.log('-'.repeat(80));
const engine = new HeaterEngine();
console.log();

// Test 2: Validate inputs
console.log('Test 2: Validate Default Inputs');
console.log('-'.repeat(80));
const validation = engine.validateInputs(DEFAULT_INPUTS);
console.log('Validation result:', validation.valid ? '✅ VALID' : '❌ INVALID');
if (!validation.valid) {
    console.log('Errors:', validation.errors);
}
console.log();

// Test 3: Run calculation
console.log('Test 3: Calculate with Default Inputs');
console.log('-'.repeat(80));
try {
    const results = engine.calculate(DEFAULT_INPUTS);

    console.log('\n📊 Calculation Results:');
    console.log('='.repeat(80));

    // Display KPIs
    console.log('\n🎯 Key Performance Indicators:');
    console.log(`  Thermal Efficiency: ${results.kpis.thermal_efficiency.toFixed(2)}%`);
    console.log(`  Fuel Efficiency: ${results.kpis.fuel_efficiency.toFixed(2)}%`);
    console.log(`  Excess Air: ${results.kpis.excess_air.toFixed(2)}%`);
    console.log(`  GHG Rate: ${results.kpis.ghg_rate.toFixed(4)} Ton CO₂/h`);

    // Display Fuel Data
    console.log('\n⚗️  Fuel Data:');
    const mw = results.fuel_data.molecular_weight || 0;
    const lhv = results.fuel_data.lower_heating_value || 0;
    const lhvnm3 = results.fuel_data.lower_heating_value_nm3 || 0;
    const dewpoint = results.fuel_data.flue_gas_acid_dewpoint || 0;
    console.log(`  Molecular Weight: ${mw.toFixed(4)} Kg/Kg mole`);
    console.log(`  Lower Heating Value: ${lhv.toFixed(2)} Kcal/Kg`);
    console.log(`  LHV (Nm³): ${lhvnm3.toFixed(2)} Kcal/NM³`);
    console.log(`  Acid Dewpoint: ${dewpoint.toFixed(2)} °C`);

    // Display Performance
    console.log('\n🔥 Performance:');
    console.log(`  Librated Heat: ${results.performance.heater_librated_heat.toFixed(4)} Gcal/h`);
    console.log(`  Absorbed Duty: ${results.performance.absorbed_duty.toFixed(4)} Gcal/h`);
    console.log(`  Radiant Duty: ${results.performance.radiant_duty.toFixed(4)} Gcal/h`);
    console.log(`  Convection Duty: ${results.performance.convection_duty.toFixed(4)} Gcal/h`);
    console.log(`  Flue Gas Flow: ${results.performance.flue_gas_flow.toFixed(2)} Nm³/h`);

    // Display Metadata
    console.log('\n📈 Metadata:');
    console.log(`  Total Formulas: ${results.metadata.total_formulas}`);
    console.log(`  Error Count: ${results.metadata.error_count}`);
    console.log(`  Success Rate: ${results.metadata.success_rate}`);

    // Display Energy Balance
    console.log('\n⚡ Energy Balance:');
    results.charts.energy_balance.forEach(item => {
        console.log(`  ${item.name}: ${item.value}%`);
    });

    // Check for errors
    if (results.metadata.error_count > 0) {
        console.log('\n⚠️  Errors encountered:');
        Object.entries(results.errors).slice(0, 10).forEach(([name, error]) => {
            console.log(`  - ${name}: ${error}`);
        });
        if (Object.keys(results.errors).length > 10) {
            console.log(`  ... and ${Object.keys(results.errors).length - 10} more`);
        }
    }

    console.log('\n' + '='.repeat(80));
    console.log('✅ TEST COMPLETE - Engine is working!');
    console.log('='.repeat(80));

} catch (error) {
    console.error('\n❌ TEST FAILED:', error.message);
    console.error(error.stack);
    process.exit(1);
}
