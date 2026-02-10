/**
 * Debug a specific formula
 */

import { OUTPUT_SPECS } from '../src/engine/formula-specs.js';
import { translateFormula } from '../src/engine/translator.js';

// Find molecular_weight spec
const mwSpec = OUTPUT_SPECS.find(s => s.name === 'molecular_weight');
console.log('\n🔍 Molecular Weight Spec:');
console.log('Row:', mwSpec.row);
console.log('Excel Formula:', mwSpec.excel_formula);
console.log('Computed Snapshot:', mwSpec.computed_snapshot);

const translated = translateFormula(mwSpec.excel_formula);
console.log('Translated:', translated);

// Find what C464 is
const c464Spec = OUTPUT_SPECS.find(s => s.row === 464);
console.log('\n🔍 C464 (Row 464) Spec:');
console.log('Name:', c464Spec.name);
console.log('Desc:', c464Spec.desc);
console.log('Excel Formula:', c464Spec.excel_formula);
console.log('Computed Snapshot:', c464Spec.computed_snapshot);

const translatedC464 = translateFormula(c464Spec.excel_formula);
console.log('Translated:', translatedC464);

// Check for SUM formulas
console.log('\n🔍 Looking for SUM in formula:');
if (c464Spec.excel_formula && c464Spec.excel_formula.includes('SUM')) {
    console.log('Found SUM formula!');
    console.log('Original:', c464Spec.excel_formula);
    console.log('Translated:', translatedC464);
}
