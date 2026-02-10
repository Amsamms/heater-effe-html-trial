/**
 * Debug script to see what's actually calculated
 */

import { HeaterEngine } from '../src/engine/heater-engine.js';
import { DEFAULT_INPUTS } from '../src/data/defaults.js';

const engine = new HeaterEngine();
const results = engine.calculate(DEFAULT_INPUTS);

console.log('\n🔍 Debugging Results:\n');

// Check specific outputs
console.log('molecular_weight:', results.all_outputs.molecular_weight);
console.log('lower_heating_value:', results.all_outputs.lower_heating_value);
console.log('thermal_efficiency:', results.all_outputs.thermal_efficiency);
console.log('fuel_efficiency:', results.all_outputs.fuel_efficiency);
console.log('excess_air:', results.all_outputs.excess_air);

console.log('\n📊 Sample of first 20 outputs:');
const outputKeys = Object.keys(results.all_outputs).slice(0, 20);
outputKeys.forEach(key => {
    const value = results.all_outputs[key];
    console.log(`  ${key}: ${value} (${typeof value})`);
});

console.log('\n🎯 KPIs object:');
console.log(results.kpis);

console.log('\n⚗️  Fuel Data object:');
console.log(results.fuel_data);
