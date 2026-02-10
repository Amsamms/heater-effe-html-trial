#!/usr/bin/env python3
"""
Generate Test Fixtures for Heater Efficiency Calculator
Creates 20 test scenarios by running the Python/Streamlit calculator
and exporting inputs + expected outputs to JSON files.

Usage:
    python scripts/generate_test_fixtures.py

Output:
    tests/fixtures/scenario-{1-20}.json
"""

import sys
import os
import json
from pathlib import Path

# Add Streamlit project to path
STREAMLIT_PATH = Path('/home/amsamms/projects/Heater_effeciency_streamlit')
sys.path.insert(0, str(STREAMLIT_PATH))

from heater_model import Heater, INPUT_SPECS, OUTPUT_SPECS

# Create fixtures directory
FIXTURES_DIR = Path(__file__).parent.parent / 'tests' / 'fixtures'
FIXTURES_DIR.mkdir(parents=True, exist_ok=True)


def create_default_inputs():
    """Create default input values (matches defaults.js)"""
    return {
        'fuel_gas_flow_corrected': 837.0,
        'fuel_gas_temp': 27.0,
        'air_temperature': 28.0,
        'o2_analyzer': 3.3,
        'stack_temp': 179.0,
        'arch_temp_bwt': 752.0,
        'fuel_gas_composition': None,
        'c1': 78.19,
        'c2': 9.44,
        'c2_unsat': 0.0,
        'c3': 5.62,
        'c3_unsat': 0.0,
        'i_c4': 1.05,
        'n_c4': 1.53,
        'c4_unsat': 0.0,
        'c5': 0.53,
        'c6': 0.18,
        'n2': 2.05,
        'h2': 1.41,
        'O2_argon': 0.0,
        'co': 0.0,
        'co2': 0.0,
        'h2s': 0.0,
        'trends': None,
        'burner_pressure': 1.5,
        'draft_pressure': -1.0,
        'min_skin_coils_temp': 490.0,
        'max_skin_coils_temp': 522.0,
        'avg_skin_coils_temp': 506.0,
        'continuous_emission_monitoring_system_cems': None,
        'dust_analyzer': 0.0,
        'flue_gas_sox_analyzer': 0.0,
        'flue_gas_nox_analyzer': 150.0,
        'flue_gas_co_analyzer': 15.0,
        'flue_gas_o2_analyzer': 3.3,
        'flue_gas_flow': 10777.0,
        'flue_gas_pressure': 1013.0,
        'flue_gas_temp': 179.0,
        'constants': None,
        'sea_level_pressure': 1013.25,
        'relative_humidity': 50.0,
        'altitude': 0.0,
        'radiation_loss': 1.5
    }


def create_test_scenarios():
    """Create 20 diverse test scenarios"""
    base = create_default_inputs()

    scenarios = [
        # 1. Default values (baseline)
        {
            'name': 'Default Values',
            'description': 'Baseline scenario with default input values',
            'inputs': base.copy()
        },

        # 2. High fuel flow
        {
            'name': 'High Fuel Flow',
            'description': 'Increased fuel gas flow to 1200 Nm³/h',
            'inputs': {**base, 'fuel_gas_flow_corrected': 1200.0}
        },

        # 3. Low fuel flow
        {
            'name': 'Low Fuel Flow',
            'description': 'Reduced fuel gas flow to 500 Nm³/h',
            'inputs': {**base, 'fuel_gas_flow_corrected': 500.0}
        },

        # 4. High stack temperature
        {
            'name': 'High Stack Temperature',
            'description': 'Elevated stack temperature to 240°C',
            'inputs': {**base, 'stack_temp': 240.0}
        },

        # 5. Low stack temperature
        {
            'name': 'Low Stack Temperature',
            'description': 'Reduced stack temperature to 140°C',
            'inputs': {**base, 'stack_temp': 140.0}
        },

        # 6. High excess air (high O2)
        {
            'name': 'High Excess Air',
            'description': 'High O2 analyzer reading (5.5%)',
            'inputs': {**base, 'o2_analyzer': 5.5}
        },

        # 7. Low excess air (low O2)
        {
            'name': 'Low Excess Air',
            'description': 'Low O2 analyzer reading (1.5%)',
            'inputs': {**base, 'o2_analyzer': 1.5}
        },

        # 8. Rich methane composition
        {
            'name': 'Rich Methane',
            'description': 'High methane content (90% C1)',
            'inputs': {**base, 'c1': 90.0, 'c2': 5.0, 'c3': 2.0, 'n2': 2.0, 'h2': 1.0}
        },

        # 9. Heavy hydrocarbon mix
        {
            'name': 'Heavy Hydrocarbons',
            'description': 'More C3+ components',
            'inputs': {**base, 'c1': 60.0, 'c2': 15.0, 'c3': 12.0, 'i_c4': 4.0, 'n_c4': 5.0, 'c5': 2.0, 'c6': 1.0, 'n2': 1.0}
        },

        # 10. Cold ambient conditions
        {
            'name': 'Cold Ambient',
            'description': 'Low air and fuel temperatures',
            'inputs': {**base, 'air_temperature': 5.0, 'fuel_gas_temp': 10.0}
        },

        # 11. Hot ambient conditions
        {
            'name': 'Hot Ambient',
            'description': 'High air and fuel temperatures',
            'inputs': {**base, 'air_temperature': 45.0, 'fuel_gas_temp': 40.0}
        },

        # 12. High skin temperature
        {
            'name': 'High Skin Temperature',
            'description': 'Elevated coil skin temperatures',
            'inputs': {**base, 'min_skin_coils_temp': 520.0, 'max_skin_coils_temp': 560.0, 'avg_skin_coils_temp': 540.0}
        },

        # 13. Low skin temperature
        {
            'name': 'Low Skin Temperature',
            'description': 'Reduced coil skin temperatures',
            'inputs': {**base, 'min_skin_coils_temp': 450.0, 'max_skin_coils_temp': 490.0, 'avg_skin_coils_temp': 470.0}
        },

        # 14. High radiation loss
        {
            'name': 'High Radiation Loss',
            'description': 'Increased radiation loss to 3%',
            'inputs': {**base, 'radiation_loss': 3.0}
        },

        # 15. Minimal radiation loss
        {
            'name': 'Minimal Radiation Loss',
            'description': 'Reduced radiation loss to 0.5%',
            'inputs': {**base, 'radiation_loss': 0.5}
        },

        # 16. High pressure operation
        {
            'name': 'High Pressure',
            'description': 'Elevated burner pressure',
            'inputs': {**base, 'burner_pressure': 3.0}
        },

        # 17. Low pressure operation
        {
            'name': 'Low Pressure',
            'description': 'Reduced burner pressure',
            'inputs': {**base, 'burner_pressure': 0.5}
        },

        # 18. Combined stress test (high load)
        {
            'name': 'High Load Stress',
            'description': 'High fuel flow + high stack temp + high O2',
            'inputs': {**base, 'fuel_gas_flow_corrected': 1100.0, 'stack_temp': 230.0, 'o2_analyzer': 5.0}
        },

        # 19. Combined stress test (low load)
        {
            'name': 'Low Load Stress',
            'description': 'Low fuel flow + low stack temp + low O2',
            'inputs': {**base, 'fuel_gas_flow_corrected': 600.0, 'stack_temp': 150.0, 'o2_analyzer': 2.0}
        },

        # 20. Optimal efficiency scenario
        {
            'name': 'Optimal Efficiency',
            'description': 'Tuned for maximum efficiency',
            'inputs': {**base, 'o2_analyzer': 2.5, 'stack_temp': 160.0, 'radiation_loss': 1.0}
        }
    ]

    return scenarios


def run_calculation(inputs):
    """Run heater calculation and return all outputs"""
    # Create heater instance with inputs
    heater = Heater(**inputs)

    # Compute all outputs
    results = heater.compute()

    # Extract all output values
    outputs = {}
    for spec in OUTPUT_SPECS:
        value = results.get(spec.name)
        # Convert to native Python types for JSON serialization
        if value is not None:
            if hasattr(value, 'item'):  # numpy types
                value = value.item()
            outputs[spec.name] = value
        else:
            outputs[spec.name] = None

    return outputs


def generate_fixtures():
    """Generate all test fixtures"""
    print('🔧 Generating Test Fixtures for Heater Efficiency Calculator\n')

    scenarios = create_test_scenarios()

    for i, scenario in enumerate(scenarios, 1):
        print(f'Scenario {i:2d}: {scenario["name"]}...')

        try:
            # Run calculation
            outputs = run_calculation(scenario['inputs'])

            # Create fixture
            fixture = {
                'scenario_id': i,
                'name': scenario['name'],
                'description': scenario['description'],
                'inputs': scenario['inputs'],
                'expected_outputs': outputs
            }

            # Save to JSON file
            fixture_path = FIXTURES_DIR / f'scenario-{i:02d}.json'
            with open(fixture_path, 'w') as f:
                json.dump(fixture, f, indent=2)

            # Print key outputs
            thermal_eff = outputs.get('thermal_efficiency', 0)
            fuel_eff = outputs.get('fuel_efficiency', 0)
            excess_air = outputs.get('excess_air', 0)
            print(f'           ✓ Thermal Eff: {thermal_eff:.2f}% | Fuel Eff: {fuel_eff:.2f}% | Excess Air: {excess_air:.2f}%')

        except Exception as e:
            print(f'           ✗ ERROR: {e}')
            continue

    print(f'\n✅ Generated {len(scenarios)} test fixtures in {FIXTURES_DIR}')
    print(f'   Each fixture contains:')
    print(f'   - 43 input parameters')
    print(f'   - 406 expected output values')
    print(f'   - Scenario metadata')


if __name__ == '__main__':
    generate_fixtures()
