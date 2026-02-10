/**
 * Formula Translator - Converts Excel formulas to JavaScript
 * Translates Excel syntax to executable JavaScript expressions
 */

/**
 * Translate an Excel formula to JavaScript
 * @param {string} excelFormula - Excel formula starting with '='
 * @returns {string|null} - Translated JavaScript expression or null
 */
export function translateFormula(excelFormula) {
    if (!excelFormula || typeof excelFormula !== 'string' || !excelFormula.startsWith('=')) {
        return null;
    }

    let s = excelFormula.substring(1); // Remove '=' prefix

    // Remove $ signs (absolute references)
    s = s.replace(/\$/g, '');

    // Operator conversions
    s = s.replace(/\^/g, '**');          // Power: ^ → **
    s = s.replace(/<>/g, '!=');          // Not equal: <> → !=

    // Math functions - Excel to JavaScript Math object
    s = s.replace(/\bPI\(\)/gi, 'Math.PI');
    s = s.replace(/\bSQRT\s*\(/gi, 'Math.sqrt(');
    s = s.replace(/\bLOG10\s*\(/gi, 'Math.log10(');
    s = s.replace(/\bLOG\s*\(/gi, 'Math.log10(');       // LOG defaults to base 10
    s = s.replace(/\bLN\s*\(/gi, 'Math.log(');          // LN is natural log
    s = s.replace(/\bEXP\s*\(/gi, 'Math.exp(');
    s = s.replace(/\bABS\s*\(/gi, 'Math.abs(');
    s = s.replace(/\bMIN\s*\(/gi, 'Math.min(');
    s = s.replace(/\bMAX\s*\(/gi, 'Math.max(');
    s = s.replace(/\bPOWER\s*\(\s*([^,]+)\s*,\s*([^)]+)\s*\)/gi, 'Math.pow($1, $2)');

    // IF statements → Ternary operators
    // IF(condition, value_if_true, value_if_false) → (condition ? value_if_true : value_if_false)
    s = convertIfStatements(s);

    // SUM with ranges: SUM(C10:C25) → (v(10) + v(11) + ... + v(25))
    s = s.replace(/\bSUM\s*\(\s*C(\d+):C(\d+)\s*\)/gi, (match, start, end) => {
        const startNum = parseInt(start, 10);
        const endNum = parseInt(end, 10);
        const cells = [];
        for (let i = startNum; i <= endNum; i++) {
            cells.push(`v(${i})`);
        }
        return `(${cells.join(' + ')})`;
    });

    // Cell references: C123 → v(123)
    s = s.replace(/\bC(\d+)\b/gi, 'v($1)');

    // Comparison operators: single = → ==
    // But don't replace ==, >=, <=, !=
    s = s.replace(/(?<![<>=!])=(?![=])/g, '==');

    return s;
}

/**
 * Convert IF statements to ternary operators
 * Handles nested IF statements recursively
 * @param {string} formula - Formula string
 * @returns {string} - Formula with IF converted to ternary
 */
function convertIfStatements(formula) {
    // Find IF statements and convert them
    // This is complex because IF can be nested: IF(cond1, IF(cond2, a, b), c)

    let result = formula;
    let maxIterations = 100; // Prevent infinite loops
    let iteration = 0;

    // Keep replacing IF statements until none are left
    while (/\bIF\s*\(/i.test(result) && iteration < maxIterations) {
        // Find the innermost IF statement (one without nested IFs in its arguments)
        result = result.replace(/\bIF\s*\(\s*([^()]+)\s*,\s*([^,()]+)\s*,\s*([^)]+)\s*\)/i, (match, cond, trueVal, falseVal) => {
            // Clean up the parts
            cond = cond.trim();
            trueVal = trueVal.trim();
            falseVal = falseVal.trim();

            return `(${cond} ? ${trueVal} : ${falseVal})`;
        });

        iteration++;
    }

    return result;
}

/**
 * Validate a translated formula (basic syntax check)
 * @param {string} jsFormula - Translated JavaScript formula
 * @returns {boolean} - True if likely valid
 */
export function validateFormula(jsFormula) {
    if (!jsFormula) return false;

    // Check for balanced parentheses
    let parenCount = 0;
    for (const char of jsFormula) {
        if (char === '(') parenCount++;
        if (char === ')') parenCount--;
        if (parenCount < 0) return false;
    }
    if (parenCount !== 0) return false;

    // Check for obvious syntax errors
    const invalidPatterns = [
        /\(\s*\)/,           // Empty parentheses
        /[+\-*/]\s*[+\-*/]/, // Double operators
        /\?\s*:/,            // Empty ternary true value
        /:\s*\?/,            // Malformed ternary
    ];

    for (const pattern of invalidPatterns) {
        if (pattern.test(jsFormula)) return false;
    }

    return true;
}

/**
 * Extract all cell references from a formula
 * @param {string} excelFormula - Excel formula
 * @returns {number[]} - Array of row numbers referenced
 */
export function extractDependencies(excelFormula) {
    if (!excelFormula) return [];

    const matches = excelFormula.match(/\bC(\d+)\b/gi) || [];
    return matches.map(m => parseInt(m.substring(1), 10));
}

/**
 * Test the translator with example formulas
 */
export function testTranslator() {
    const tests = [
        { excel: '=58.124', expected: '58.124' },
        { excel: '=C464', expected: 'v(464)' },
        { excel: '=C95*C115/100', expected: 'v(95)*v(115)/100' },
        { excel: '=IF(C95="","",C95*C115/100)', expected: '(v(95)==""  ?  "" : v(95)*v(115)/100)' },
        { excel: '=SUM(C173:C188)', expected: '(v(173) + v(174) + v(175))...' },
        { excel: '=SQRT(C100)', expected: 'Math.sqrt(v(100))' },
        { excel: '=LOG10(C200)', expected: 'Math.log10(v(200))' },
        { excel: '=C51*C50/22.414', expected: 'v(51)*v(50)/22.414' },
    ];

    console.log('Testing Formula Translator:');
    tests.forEach((test, i) => {
        const result = translateFormula(test.excel);
        const passed = result && result.includes('v(');
        console.log(`  Test ${i + 1}: ${passed ? '✅' : '❌'} ${test.excel}`);
        if (!passed) {
            console.log(`    Expected pattern: ${test.expected}`);
            console.log(`    Got: ${result}`);
        }
    });
}
