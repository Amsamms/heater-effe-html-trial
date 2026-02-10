#!/usr/bin/env python3
"""
Extract OUTPUT_SPECS from heater_model.py and convert to JavaScript format
"""

import sys
import re
import json

# Add parent directory to path to import heater_model
sys.path.insert(0, '/home/amsamms/projects/Heater_effeciency_streamlit')

from heater_model import OUTPUT_SPECS, INPUT_SPECS

def escape_js_string(s):
    """Escape string for JavaScript"""
    if s is None:
        return 'null'
    return json.dumps(str(s))

def convert_to_js():
    """Convert OUTPUT_SPECS to JavaScript array"""

    print("/**")
    print(" * Formula Specifications - Auto-generated from Python")
    print(" * Total Formulas: {}".format(len(OUTPUT_SPECS)))
    print(" */")
    print()
    print("export const OUTPUT_SPECS = [")

    for i, spec in enumerate(OUTPUT_SPECS):
        comma = ',' if i < len(OUTPUT_SPECS) - 1 else ''

        print("    {")
        print(f"        name: {escape_js_string(spec.name)},")
        print(f"        desc: {escape_js_string(spec.desc)},")
        print(f"        uom: {escape_js_string(spec.uom)},")
        print(f"        section: {escape_js_string(spec.section)},")
        print(f"        row: {spec.row},")
        print(f"        excel_formula: {escape_js_string(spec.excel_formula)},")
        # Handle None properly for JavaScript
        snapshot_value = 'null' if spec.computed_snapshot is None else spec.computed_snapshot
        print(f"        computed_snapshot: {snapshot_value}")
        print(f"    }}{comma}")

    print("];")
    print()
    print(f"// Total: {len(OUTPUT_SPECS)} formulas")

def create_row_mappings():
    """Create ROW_TO_INPUT and ROW_TO_OUTPUT mappings"""

    print("\n/**")
    print(" * Row to Input Name Mapping")
    print(" */")
    print("export const ROW_TO_INPUT = {")
    for spec in INPUT_SPECS:
        if spec.row is not None:
            print(f"    {spec.row}: '{spec.name}',")
    print("};")

    print("\n/**")
    print(" * Row to Output Name Mapping")
    print(" */")
    print("export const ROW_TO_OUTPUT = {")
    for spec in OUTPUT_SPECS:
        if spec.row is not None:
            print(f"    {spec.row}: '{spec.name}',")
    print("};")

def print_statistics():
    """Print statistics about formulas"""

    # Count formula patterns
    constants = sum(1 for s in OUTPUT_SPECS if s.excel_formula and re.match(r'^=[\d.]+$', s.excel_formula))
    references = sum(1 for s in OUTPUT_SPECS if s.excel_formula and re.match(r'^=C\d+$', s.excel_formula))
    has_if = sum(1 for s in OUTPUT_SPECS if s.excel_formula and 'IF(' in s.excel_formula.upper())
    has_sum = sum(1 for s in OUTPUT_SPECS if s.excel_formula and 'SUM(' in s.excel_formula.upper())
    has_math = sum(1 for s in OUTPUT_SPECS if s.excel_formula and any(f in s.excel_formula.upper() for f in ['SQRT(', 'LOG(', 'LN(', 'EXP(', 'POWER(']))

    print("\n/**")
    print(" * Formula Statistics:")
    print(f" * Total formulas: {len(OUTPUT_SPECS)}")
    print(f" * Constants: {constants}")
    print(f" * Simple references: {references}")
    print(f" * Conditionals (IF): {has_if}")
    print(f" * SUM operations: {has_sum}")
    print(f" * Math functions: {has_math}")
    print(" */")

if __name__ == '__main__':
    print_statistics()
    print()
    convert_to_js()
    print()
    create_row_mappings()
