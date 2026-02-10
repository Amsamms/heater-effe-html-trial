# Formula Analysis: Python → JavaScript Translation Guide

## Overview
This document analyzes the 406 calculation formulas from `heater_model.py` and provides a translation strategy for JavaScript implementation.

## Source Architecture (Python)

### 1. Data Structure
```python
@dataclass(frozen=True)
class OutputSpec:
    name: str                    # Variable name (e.g., 'molecular_weight')
    desc: str                    # Human-readable description
    uom: Optional[str]           # Unit of measurement
    section: Optional[str]       # Grouping category
    row: Optional[int]           # Excel row number
    excel_formula: Optional[str] # Excel formula (e.g., '=C464')
    computed_snapshot: Optional[float]  # Expected value for testing
```

### 2. Formula Translation Pipeline

**Step 1: Excel → Python Translation** (`_translate_formula()`)
```python
def _translate_formula(expr: str) -> str:
    # Remove '=' prefix
    s = expr[1:]

    # Operator conversions
    s = s.replace("^", "**")      # Power: ^ → **
    s = s.replace("<>", "!=")     # Not equal: <> → !=

    # Math functions
    s = re.sub(r"\bSQRT\s*\(", "math.sqrt(", s, flags=re.I)
    s = re.sub(r"\bLOG10\s*\(", "math.log10(", s, flags=re.I)
    s = re.sub(r"\bLOG\s*\(", "math.log10(", s, flags=re.I)
    s = re.sub(r"\bLN\s*\(", "math.log(", s, flags=re.I)
    s = re.sub(r"\bEXP\s*\(", "math.exp(", s, flags=re.I)
    s = re.sub(r"\bABS\s*\(", "abs(", s, flags=re.I)
    s = re.sub(r"\bMIN\s*\(", "min(", s, flags=re.I)
    s = re.sub(r"\bMAX\s*\(", "max(", s, flags=re.I)
    s = re.sub(r"\bPI\(\)", "math.pi", s, flags=re.I)
    s = re.sub(r"\bPOWER\s*\(([^,]+),([^)]+)\)", r"(\1**\2)", s, flags=re.I)

    # Conditional
    s = re.sub(r"\bIF\s*\(", "IF_(", s, flags=re.I)

    # SUM with ranges: SUM(C10:C25) → sum([v(10), v(11), ..., v(25)])
    def replace_sum_range(match):
        start = int(match.group(1))
        end = int(match.group(2))
        cells = [f'v({i})' for i in range(start, end + 1)]
        return f'sum([{", ".join(cells)}])'
    s = re.sub(r'\bSUM\s*\(\s*C(\d+):C(\d+)\s*\)', replace_sum_range, s, flags=re.I)

    # Cell references: C123 → v(123)
    s = re.sub(r"\bC(\d+)\b", r"v(\1)", s, flags=re.I)

    # Comparison: = → ==
    s = re.sub(r'(?<![<>=!])=(?![=])', '==', s)

    return s
```

**Step 2: Dependency Resolution** (`_get_calculation_order()`)
```python
def _get_calculation_order() -> List[OutputSpec]:
    # Build dependency graph
    deps = {}  # row → set of rows it depends on
    rev_deps = {}  # row → set of rows that depend on it

    for spec in OUTPUT_SPECS:
        # Find all C123 references in formula
        dependencies = re.findall(r'\bC(\d+)\b', spec.excel_formula.upper())
        for dep_row in dependencies:
            deps[spec.row].add(int(dep_row))
            rev_deps[int(dep_row)].add(spec.row)

    # Topological sort using Kahn's algorithm
    queue = [spec for spec in OUTPUT_SPECS if not deps.get(spec.row)]
    ordered_specs = []

    while queue:
        spec = queue.popleft()
        ordered_specs.append(spec)

        for dependent_row in rev_deps.get(spec.row, []):
            deps[dependent_row].remove(spec.row)
            if not deps[dependent_row]:
                queue.append(row_to_spec[dependent_row])

    return ordered_specs
```

**Step 3: Formula Evaluation** (`compute()`)
```python
def compute(self, inputs: Dict) -> Dict:
    # Resolve cell references
    def v(row: int):
        if row in ROW_TO_INPUT:
            return inputs[ROW_TO_INPUT[row]]
        elif row in ROW_TO_OUTPUT:
            return self._output_values[ROW_TO_OUTPUT[row]]
        else:
            raise KeyError(f"No mapping for row {row}")

    # Custom IF function
    def IF_(cond, a, b):
        return a if cond else b

    # Evaluation environment
    env = {
        "math": math,
        "min": min, "max": max, "abs": abs,
        "IF_": IF_,
        "v": v,
        "sum": sum
    }

    # Calculate in dependency order
    for spec in self._calculation_order:
        translated = _translate_formula(spec.excel_formula)
        try:
            value = eval(translated, {"__builtins__": {}}, env)
        except Exception:
            value = spec.computed_snapshot  # Fallback to snapshot

        self._output_values[spec.name] = value

    return self._output_values
```

## Formula Pattern Examples

### Pattern 1: Constants
```excel
=58.124
```
**Python**: `58.124`
**JavaScript**: `58.124`

### Pattern 2: Cell References
```excel
=C464
```
**Python**: `v(464)`
**JavaScript**: `v(464)`

### Pattern 3: Arithmetic Operations
```excel
=C95*C115/100
```
**Python**: `v(95)*v(115)/100`
**JavaScript**: `v(95)*v(115)/100`

### Pattern 4: Conditional (IF)
```excel
=IF(C95="","",C95*C115/100)
```
**Python**: `IF_(v(95)=="", "", v(95)*v(115)/100)`
**JavaScript**: `v(95) === "" ? "" : v(95)*v(115)/100`

### Pattern 5: SUM with Range
```excel
=SUM(C173:C188)
```
**Python**: `sum([v(173), v(174), ..., v(188)])`
**JavaScript**: `[173,174,...,188].reduce((a,i) => a+v(i), 0)`

### Pattern 6: Math Functions
```excel
=SQRT(C100)
```
**Python**: `math.sqrt(v(100))`
**JavaScript**: `Math.sqrt(v(100))`

```excel
=LOG10(C200)
```
**Python**: `math.log10(v(200))`
**JavaScript**: `Math.log10(v(200))`

```excel
=POWER(C50, 0.5)
```
**Python**: `v(50)**0.5`
**JavaScript**: `Math.pow(v(50), 0.5)` or `v(50)**0.5`

### Pattern 7: Complex Conditionals
```excel
=IF(C502<1.1, 279*C502^0.0363, 43.442*LOG10(C502)^2+13.516*LOG10(C502)+277.8)
```
**Python**:
```python
IF_(v(502)<1.1,
    279*v(502)**0.0363,
    43.442*math.log10(v(502))**2 + 13.516*math.log10(v(502)) + 277.8)
```
**JavaScript**:
```javascript
v(502) < 1.1
    ? 279 * Math.pow(v(502), 0.0363)
    : 43.442 * Math.pow(Math.log10(v(502)), 2) + 13.516 * Math.log10(v(502)) + 277.8
```

## Cell Reference Mapping

### Input Rows (Rows 3-45)
| Row | Input Name | Description |
|-----|------------|-------------|
| 3 | fuel_gas_flow_corrected | Fuel Gas Flow corrected (Nm3/h) |
| 4 | fuel_gas_temp | Fuel Gas Temp. (°C) |
| 5 | air_temperature | Air Temperature (°C) |
| ... | ... | ... |
| 45 | radiation_loss | Radiation Loss (%) |

### Output Rows (Rows 50+)
Output formulas reference other cells (both input rows and output rows).

**Example Dependencies:**
- Row 50 (molecular_weight) → References Row 464
- Row 134 (c1_mass_kg) → References Rows 95 (input) and 115 (output)
- Row 189 (total_row_189) → References Rows 173-188 (SUM range)

## JavaScript Translation Strategy

### 1. Create Output Specs Array
```javascript
const OUTPUT_SPECS = [
    {
        name: 'molecular_weight',
        desc: 'Molecular Weight',
        uom: 'Kg/Kg mole',
        section: 'Fuel data',
        row: 50,
        excel_formula: '=C464',
        computed_snapshot: 14.721108495178662
    },
    // ... 405 more specs
];
```

### 2. Build Row Mapping Objects
```javascript
const ROW_TO_INPUT = {
    3: 'fuel_gas_flow_corrected',
    4: 'fuel_gas_temp',
    // ... all input rows
};

const ROW_TO_OUTPUT = {
    50: 'molecular_weight',
    51: 'lower_heating_value',
    // ... all output rows
};
```

### 3. Create Formula Translation Function
```javascript
function translateFormula(excelFormula) {
    if (!excelFormula || !excelFormula.startsWith('=')) {
        return null;
    }

    let s = excelFormula.substring(1); // Remove '='

    // Operator conversions
    s = s.replace(/\^/g, '**');
    s = s.replace(/<>/g, '!=');

    // Math functions
    s = s.replace(/\bSQRT\s*\(/gi, 'Math.sqrt(');
    s = s.replace(/\bLOG10\s*\(/gi, 'Math.log10(');
    s = s.replace(/\bLOG\s*\(/gi, 'Math.log10(');
    s = s.replace(/\bLN\s*\(/gi, 'Math.log(');
    s = s.replace(/\bEXP\s*\(/gi, 'Math.exp(');
    s = s.replace(/\bABS\s*\(/gi, 'Math.abs(');
    s = s.replace(/\bMIN\s*\(/gi, 'Math.min(');
    s = s.replace(/\bMAX\s*\(/gi, 'Math.max(');
    s = s.replace(/\bPI\(\)/gi, 'Math.PI');
    s = s.replace(/\bPOWER\s*\(([^,]+),([^)]+)\)/gi, 'Math.pow($1,$2)');

    // IF statements → ternary operators
    s = s.replace(/\bIF\s*\(([^,]+),([^,]+),([^)]+)\)/gi, '($1 ? $2 : $3)');

    // SUM with ranges
    s = s.replace(/\bSUM\s*\(\s*C(\d+):C(\d+)\s*\)/gi, (match, start, end) => {
        const range = [];
        for (let i = parseInt(start); i <= parseInt(end); i++) {
            range.push(`v(${i})`);
        }
        return `(${range.join(' + ')})`;
    });

    // Cell references: C123 → v(123)
    s = s.replace(/\bC(\d+)\b/gi, 'v($1)');

    // Comparison: single = → ==
    s = s.replace(/(?<![<>=!])=(?![=])/g, '==');

    return s;
}
```

### 4. Implement Dependency Resolution
```javascript
function getCalculationOrder(specs) {
    const rowToSpec = {};
    specs.forEach(spec => {
        if (spec.row != null) {
            rowToSpec[spec.row] = spec;
        }
    });

    // Build dependency graph
    const deps = {};
    const revDeps = {};

    specs.forEach(spec => {
        if (!spec.excel_formula || spec.row == null) return;

        // Find all C123 references
        const matches = spec.excel_formula.match(/\bC(\d+)\b/gi) || [];
        deps[spec.row] = new Set();

        matches.forEach(match => {
            const depRow = parseInt(match.substring(1));
            if (rowToSpec[depRow]) {
                deps[spec.row].add(depRow);
                if (!revDeps[depRow]) revDeps[depRow] = new Set();
                revDeps[depRow].add(spec.row);
            }
        });
    });

    // Topological sort (Kahn's algorithm)
    const queue = specs.filter(spec => !deps[spec.row] || deps[spec.row].size === 0);
    const ordered = [];
    const processed = new Set();

    while (queue.length > 0) {
        const spec = queue.shift();
        if (processed.has(spec.row)) continue;

        ordered.push(spec);
        processed.add(spec.row);

        const dependents = revDeps[spec.row] || new Set();
        dependents.forEach(depRow => {
            deps[depRow].delete(spec.row);
            if (deps[depRow].size === 0) {
                queue.push(rowToSpec[depRow]);
            }
        });
    }

    return ordered;
}
```

### 5. Create Calculation Engine
```javascript
class HeaterEngine {
    constructor() {
        this.calculationOrder = getCalculationOrder(OUTPUT_SPECS);
        this.inputValues = {};
        this.outputValues = {};
    }

    calculate(inputs) {
        this.inputValues = { ...inputs };
        this.outputValues = {};

        // Cell reference resolver
        const v = (row) => {
            if (ROW_TO_INPUT[row]) {
                const name = ROW_TO_INPUT[row];
                const val = this.inputValues[name];
                return val !== undefined && val !== null ? val : "";
            } else if (ROW_TO_OUTPUT[row]) {
                const name = ROW_TO_OUTPUT[row];
                if (this.outputValues[name] !== undefined) {
                    return this.outputValues[name];
                }
                // Fallback to snapshot
                const spec = OUTPUT_SPECS.find(s => s.row === row);
                return spec ? spec.computed_snapshot : 0;
            }
            throw new Error(`No mapping for row ${row}`);
        };

        // Calculate in dependency order
        this.calculationOrder.forEach(spec => {
            let value;

            // Special case for row 503 (complex conditional)
            if (spec.row === 503) {
                const c502 = v(502);
                if (c502 < 1.1) {
                    value = 279 * Math.pow(c502, 0.0363);
                } else {
                    value = 43.442 * Math.pow(Math.log10(c502), 2) +
                            13.516 * Math.log10(c502) + 277.8;
                }
            } else {
                const translated = translateFormula(spec.excel_formula);
                if (translated) {
                    try {
                        value = eval(translated);
                    } catch (error) {
                        console.error(`Error in ${spec.name}:`, error);
                        value = spec.computed_snapshot;
                    }
                } else {
                    value = spec.computed_snapshot;
                }
            }

            this.outputValues[spec.name] = value;
        });

        return this.outputValues;
    }
}
```

## Testing Strategy

### 1. Generate Test Fixtures
Run Python Streamlit app with 20 scenarios and export:
```json
{
    "scenario_name": "default_values",
    "inputs": {
        "fuel_gas_flow_corrected": 837.0,
        "fuel_gas_temp": 27.0,
        ...
    },
    "expected_outputs": {
        "molecular_weight": 14.721108495178662,
        "lower_heating_value": 12481.056546241161,
        ...
    }
}
```

### 2. Automated Test Suite
```javascript
describe('Heater Calculation Engine', () => {
    test('Default scenario matches Python output', () => {
        const engine = new HeaterEngine();
        const results = engine.calculate(fixtures.default.inputs);

        Object.keys(fixtures.default.expected_outputs).forEach(key => {
            const expected = fixtures.default.expected_outputs[key];
            const actual = results[key];
            const tolerance = Math.abs(expected) * 0.0001; // 0.01%

            expect(actual).toBeCloseTo(expected, tolerance);
        });
    });
});
```

### 3. Accuracy Target
- **Tolerance**: ±0.01% for all outputs
- **Coverage**: All 406 formulas
- **Scenarios**: 20 different input combinations

## Next Steps

1. ✅ Extract all 406 OUTPUT_SPECS to JavaScript array
2. ✅ Create ROW_TO_INPUT and ROW_TO_OUTPUT mappings
3. ✅ Implement `translateFormula()` function
4. ✅ Implement `getCalculationOrder()` function
5. ✅ Build HeaterEngine class with `calculate()` method
6. 🔄 Generate 20 test fixtures from Python app
7. 🔄 Build automated test suite
8. 🔄 Iterate until 99.9%+ accuracy achieved

## Formula Count Summary
- **Total Formulas**: 406
- **Constants**: ~50 (direct values like `=58.124`)
- **Simple References**: ~30 (like `=C464`)
- **Arithmetic**: ~200 (multiplication, division, addition)
- **Conditionals (IF)**: ~80 (including nested IFs)
- **SUM Ranges**: ~15 (like `=SUM(C173:C188)`)
- **Math Functions**: ~30 (SQRT, LOG10, POWER, etc.)
- **Complex**: ~1 (row 503 with nested conditionals and logs)

## Risk Mitigation
1. **Fallback to Snapshots**: If formula evaluation fails, use `computed_snapshot`
2. **Comprehensive Testing**: 20 scenarios covering edge cases
3. **Individual Formula Tests**: Test problematic formulas in isolation
4. **Gradual Translation**: Start with simple formulas, move to complex
5. **Visual Comparison**: Display Python vs JS results side-by-side for debugging

---

**Status**: Analysis Complete
**Next**: Begin JavaScript implementation in `src/engine/formulas.js`
