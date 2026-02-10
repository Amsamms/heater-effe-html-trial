/**
 * Accuracy Test Suite - Compares JavaScript vs Python outputs
 * Loads 20 test fixtures and validates calculation accuracy
 * Target: 99.9%+ match (±0.01% tolerance for percentages, ±0.1% for absolute values)
 */

import { HeaterEngine } from '../src/engine/heater-engine.js';
import { readFileSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const FIXTURES_DIR = join(__dirname, 'fixtures');

// Accuracy tolerances
const TOLERANCE = {
    percentage: 0.01,      // ±0.01% for percentage values (thermal_efficiency, etc.)
    absolute: 0.001,       // ±0.1% relative error for absolute values
    molecular_weight: 0.5  // ±0.5 for molecular weight (can vary more)
};

// Fields to check (key outputs)
const KEY_OUTPUTS = [
    'thermal_efficiency',
    'fuel_efficiency',
    'excess_air',
    'ghg_rate',
    'molecular_weight',
    'lower_heating_value',
    'heater_librated_heat',
    'absorbed_duty',
    'flue_gas_flow'
];

/**
 * Check if two values match within tolerance
 */
function valuesMatch(actual, expected, fieldName) {
    if (expected === null || expected === undefined) {
        return actual === 0 || actual === null || actual === undefined;
    }

    if (actual === null || actual === undefined) {
        return expected === 0;
    }

    const actualNum = parseFloat(actual);
    const expectedNum = parseFloat(expected);

    if (isNaN(actualNum) || isNaN(expectedNum)) {
        return false;
    }

    // Special case for molecular_weight
    if (fieldName === 'molecular_weight') {
        const diff = Math.abs(actualNum - expectedNum);
        return diff <= TOLERANCE.molecular_weight;
    }

    // For percentage fields (values typically 0-100)
    if (fieldName.includes('efficiency') || fieldName === 'excess_air') {
        const diff = Math.abs(actualNum - expectedNum);
        return diff <= TOLERANCE.percentage;
    }

    // For absolute values, use relative error
    if (expectedNum === 0) {
        return Math.abs(actualNum) < 0.001;
    }

    const relativeError = Math.abs((actualNum - expectedNum) / expectedNum);
    return relativeError <= TOLERANCE.absolute;
}

/**
 * Calculate accuracy percentage
 */
function calculateAccuracy(actual, expected) {
    const actualNum = parseFloat(actual);
    const expectedNum = parseFloat(expected);

    if (isNaN(actualNum) || isNaN(expectedNum) || expectedNum === 0) {
        return actualNum === expectedNum ? 100.0 : 0.0;
    }

    const relativeError = Math.abs((actualNum - expectedNum) / expectedNum);
    return Math.max(0, (1 - relativeError) * 100);
}

/**
 * Load all test fixtures
 */
function loadFixtures() {
    const files = readdirSync(FIXTURES_DIR)
        .filter(f => f.startsWith('scenario-') && f.endsWith('.json'))
        .sort();

    return files.map(file => {
        const path = join(FIXTURES_DIR, file);
        const content = readFileSync(path, 'utf-8');
        return JSON.parse(content);
    });
}

/**
 * Run accuracy test for a single scenario
 */
function testScenario(engine, fixture) {
    const { scenario_id, name, inputs, expected_outputs } = fixture;

    // Run calculation
    const startTime = performance.now();
    const results = engine.calculate(inputs);
    const duration = (performance.now() - startTime).toFixed(2);

    // Compare key outputs
    const comparisons = [];
    let matchCount = 0;

    KEY_OUTPUTS.forEach(fieldName => {
        const actual = results.all_outputs[fieldName];
        const expected = expected_outputs[fieldName];
        const matches = valuesMatch(actual, expected, fieldName);
        const accuracy = calculateAccuracy(actual, expected);

        comparisons.push({
            field: fieldName,
            actual,
            expected,
            matches,
            accuracy,
            diff: Math.abs(parseFloat(actual || 0) - parseFloat(expected || 0))
        });

        if (matches) matchCount++;
    });

    const overallAccuracy = (matchCount / KEY_OUTPUTS.length * 100).toFixed(2);

    return {
        scenario_id,
        name,
        duration: parseFloat(duration),
        comparisons,
        matchCount,
        totalFields: KEY_OUTPUTS.length,
        overallAccuracy: parseFloat(overallAccuracy),
        passed: matchCount === KEY_OUTPUTS.length
    };
}

/**
 * Format comparison result for display
 */
function formatComparison(comp) {
    const symbol = comp.matches ? '✓' : '✗';
    const actualStr = typeof comp.actual === 'number' ? comp.actual.toFixed(4) : String(comp.actual);
    const expectedStr = typeof comp.expected === 'number' ? comp.expected.toFixed(4) : String(comp.expected);
    const accuracyStr = comp.accuracy.toFixed(2) + '%';

    return `    ${symbol} ${comp.field.padEnd(25)} | Actual: ${actualStr.padStart(12)} | Expected: ${expectedStr.padStart(12)} | Accuracy: ${accuracyStr}`;
}

/**
 * Main test runner
 */
function runAccuracyTests() {
    console.log('🧪 Heater Engine Accuracy Test Suite\n');
    console.log('='.repeat(100));
    console.log('Comparing JavaScript engine vs Python calculator outputs');
    console.log('Target: 99.9%+ accuracy across all scenarios\n');

    // Load fixtures
    console.log('📂 Loading test fixtures...');
    const fixtures = loadFixtures();
    console.log(`   Found ${fixtures.length} scenarios\n`);

    // Initialize engine
    const engine = new HeaterEngine();

    // Test each scenario
    const results = [];
    let totalPassed = 0;
    let totalFailed = 0;

    fixtures.forEach((fixture, index) => {
        console.log(`Scenario ${fixture.scenario_id}: ${fixture.name}`);
        console.log('-'.repeat(100));

        const result = testScenario(engine, fixture);
        results.push(result);

        // Display comparisons
        result.comparisons.forEach(comp => {
            console.log(formatComparison(comp));
        });

        // Summary
        const status = result.passed ? '✅ PASS' : '❌ FAIL';
        console.log(`\n  ${status} | ${result.matchCount}/${result.totalFields} fields match | Overall: ${result.overallAccuracy}% | Time: ${result.duration}ms\n`);

        if (result.passed) totalPassed++;
        else totalFailed++;
    });

    // Overall summary
    console.log('='.repeat(100));
    console.log('\n📊 OVERALL RESULTS\n');

    const totalScenarios = fixtures.length;
    const passRate = (totalPassed / totalScenarios * 100).toFixed(2);

    console.log(`Total Scenarios: ${totalScenarios}`);
    console.log(`Passed: ${totalPassed} (${passRate}%)`);
    console.log(`Failed: ${totalFailed}`);

    // Calculate average accuracy per field
    console.log('\n📈 Field-Level Accuracy:\n');

    KEY_OUTPUTS.forEach(fieldName => {
        const fieldAccuracies = results.map(r => {
            const comp = r.comparisons.find(c => c.field === fieldName);
            return comp ? comp.accuracy : 0;
        });

        const avgAccuracy = (fieldAccuracies.reduce((a, b) => a + b, 0) / fieldAccuracies.length).toFixed(2);
        const minAccuracy = Math.min(...fieldAccuracies).toFixed(2);
        const maxAccuracy = Math.max(...fieldAccuracies).toFixed(2);

        console.log(`  ${fieldName.padEnd(25)} | Avg: ${avgAccuracy}% | Min: ${minAccuracy}% | Max: ${maxAccuracy}%`);
    });

    // Performance metrics
    const avgDuration = (results.reduce((sum, r) => sum + r.duration, 0) / results.length).toFixed(2);
    const minDuration = Math.min(...results.map(r => r.duration)).toFixed(2);
    const maxDuration = Math.max(...results.map(r => r.duration)).toFixed(2);

    console.log('\n⚡ Performance Metrics:\n');
    console.log(`  Average calculation time: ${avgDuration}ms`);
    console.log(`  Fastest: ${minDuration}ms`);
    console.log(`  Slowest: ${maxDuration}ms`);

    // Final verdict
    console.log('\n' + '='.repeat(100));
    if (totalPassed === totalScenarios) {
        console.log('\n🎉 ALL TESTS PASSED! JavaScript engine matches Python calculator.\n');
        return true;
    } else {
        console.log(`\n⚠️  ${totalFailed} scenario(s) failed. Review discrepancies above.\n`);
        return false;
    }
}

// Run tests
const success = runAccuracyTests();
process.exit(success ? 0 : 1);
