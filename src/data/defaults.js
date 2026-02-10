/**
 * Default Input Values
 * Extracted from Streamlit heater_app.py
 */

export const DEFAULT_INPUTS = {
    // Operation Data
    fuel_gas_flow_corrected: 837.0,
    fuel_gas_temp: 27.0,
    air_temperature: 28.0,
    o2_analyzer: 3.5,
    stack_temp: 237.0,
    arch_temp_bwt: 510.0,

    // Fuel Gas Composition (% mol)
    c1: 88.99,
    c2: 6.13,
    c2_unsat: 0.0,
    c3: 2.76,
    c3_unsat: 0.0,
    i_c4: 0.43,
    n_c4: 0.55,
    c4_unsat: 0.0,
    c5: 0.21,
    c6: 0.11,
    n2: 0.55,
    h2: 0.0,
    O2_argon: 0.0,
    co: 0.0,
    co2: 0.32,
    h2s: 0.0,

    // Trends
    burner_pressure: 2.9,
    draft_pressure: -1.5,
    min_skin_coils_temp: 432.0,
    max_skin_coils_temp: 552.0,
    avg_skin_coils_temp: 492.0,

    // CEMS (Continuous Emission Monitoring System)
    dust_analyzer: 0.0,
    flue_gas_sox_analyzer: 0.0,
    flue_gas_nox_analyzer: 85.0,
    flue_gas_co_analyzer: 20.0,
    flue_gas_o2_analyzer: 4.21,
    flue_gas_flow: 10777.0,
    flue_gas_pressure: 1013.0,
    flue_gas_temp: 237.0,

    // Constants
    sea_level_pressure: 1013.25,
    relative_humidity: 60.0,
    altitude: 0.0,
    radiation_loss: 1.5
};

/**
 * Input field metadata for form generation
 */
export const INPUT_METADATA = [
    // Operation Data Section
    {
        section: 'operation',
        name: 'fuel_gas_flow_corrected',
        label: 'Fuel Gas Flow (Corrected)',
        unit: 'Nm³/h',
        min: 0,
        max: 10000,
        step: 1,
        description: 'Corrected fuel gas flow rate'
    },
    {
        section: 'operation',
        name: 'fuel_gas_temp',
        label: 'Fuel Gas Temperature',
        unit: '°C',
        min: -50,
        max: 200,
        step: 0.1,
        description: 'Temperature of fuel gas'
    },
    {
        section: 'operation',
        name: 'air_temperature',
        label: 'Air Temperature',
        unit: '°C',
        min: -50,
        max: 100,
        step: 0.1,
        description: 'Combustion air temperature'
    },
    {
        section: 'operation',
        name: 'o2_analyzer',
        label: 'O₂ Analyzer',
        unit: 'Wet % Vol.',
        min: 0,
        max: 21,
        step: 0.01,
        description: 'Oxygen content in flue gas (wet basis)'
    },
    {
        section: 'operation',
        name: 'stack_temp',
        label: 'Stack Temperature',
        unit: '°C',
        min: 0,
        max: 1000,
        step: 1,
        description: 'Flue gas stack temperature'
    },
    {
        section: 'operation',
        name: 'arch_temp_bwt',
        label: 'Arch Temperature (BWT)',
        unit: '°C',
        min: 0,
        max: 1500,
        step: 1,
        description: 'Bridgewall temperature'
    },

    // Fuel Gas Composition Section
    {
        section: 'fuel',
        name: 'c1',
        label: 'C₁ (Methane)',
        unit: '% mol',
        min: 0,
        max: 100,
        step: 0.01,
        description: 'Methane mole percentage'
    },
    {
        section: 'fuel',
        name: 'c2',
        label: 'C₂ (Ethane)',
        unit: '% mol',
        min: 0,
        max: 100,
        step: 0.01,
        description: 'Ethane mole percentage'
    },
    {
        section: 'fuel',
        name: 'c2_unsat',
        label: 'C₂= (Ethylene)',
        unit: '% mol',
        min: 0,
        max: 100,
        step: 0.01,
        description: 'Ethylene mole percentage'
    },
    {
        section: 'fuel',
        name: 'c3',
        label: 'C₃ (Propane)',
        unit: '% mol',
        min: 0,
        max: 100,
        step: 0.01,
        description: 'Propane mole percentage'
    },
    {
        section: 'fuel',
        name: 'c3_unsat',
        label: 'C₃= (Propylene)',
        unit: '% mol',
        min: 0,
        max: 100,
        step: 0.01,
        description: 'Propylene mole percentage'
    },
    {
        section: 'fuel',
        name: 'i_c4',
        label: 'i-C₄ (Isobutane)',
        unit: '% mol',
        min: 0,
        max: 100,
        step: 0.01,
        description: 'Isobutane mole percentage'
    },
    {
        section: 'fuel',
        name: 'n_c4',
        label: 'n-C₄ (n-Butane)',
        unit: '% mol',
        min: 0,
        max: 100,
        step: 0.01,
        description: 'n-Butane mole percentage'
    },
    {
        section: 'fuel',
        name: 'c4_unsat',
        label: 'C₄= (Butylene)',
        unit: '% mol',
        min: 0,
        max: 100,
        step: 0.01,
        description: 'Butylene mole percentage'
    },
    {
        section: 'fuel',
        name: 'c5',
        label: 'C₅ (Pentane)',
        unit: '% mol',
        min: 0,
        max: 100,
        step: 0.01,
        description: 'Pentane mole percentage'
    },
    {
        section: 'fuel',
        name: 'c6',
        label: 'C₆+ (Hexane+)',
        unit: '% mol',
        min: 0,
        max: 100,
        step: 0.01,
        description: 'Hexane and heavier mole percentage'
    },
    {
        section: 'fuel',
        name: 'n2',
        label: 'N₂ (Nitrogen)',
        unit: '% mol',
        min: 0,
        max: 100,
        step: 0.01,
        description: 'Nitrogen mole percentage'
    },
    {
        section: 'fuel',
        name: 'h2',
        label: 'H₂ (Hydrogen)',
        unit: '% mol',
        min: 0,
        max: 100,
        step: 0.01,
        description: 'Hydrogen mole percentage'
    },
    {
        section: 'fuel',
        name: 'O2_argon',
        label: 'O₂/Argon',
        unit: '% mol',
        min: 0,
        max: 100,
        step: 0.01,
        description: 'Oxygen/Argon mole percentage'
    },
    {
        section: 'fuel',
        name: 'co',
        label: 'CO (Carbon Monoxide)',
        unit: '% mol',
        min: 0,
        max: 100,
        step: 0.01,
        description: 'Carbon monoxide mole percentage'
    },
    {
        section: 'fuel',
        name: 'co2',
        label: 'CO₂ (Carbon Dioxide)',
        unit: '% mol',
        min: 0,
        max: 100,
        step: 0.01,
        description: 'Carbon dioxide mole percentage'
    },
    {
        section: 'fuel',
        name: 'h2s',
        label: 'H₂S (Hydrogen Sulfide)',
        unit: '% mol',
        min: 0,
        max: 100,
        step: 0.01,
        description: 'Hydrogen sulfide mole percentage'
    },

    // Trends Section
    {
        section: 'trends',
        name: 'burner_pressure',
        label: 'Burner Pressure',
        unit: 'barg',
        min: 0,
        max: 50,
        step: 0.1,
        description: 'Burner operating pressure'
    },
    {
        section: 'trends',
        name: 'draft_pressure',
        label: 'Draft Pressure',
        unit: 'mm H₂O',
        min: -100,
        max: 100,
        step: 0.1,
        description: 'Draft pressure in firebox'
    },
    {
        section: 'trends',
        name: 'min_skin_coils_temp',
        label: 'Min Skin/Coils Temperature',
        unit: '°C',
        min: 0,
        max: 1000,
        step: 1,
        description: 'Minimum tube skin temperature'
    },
    {
        section: 'trends',
        name: 'max_skin_coils_temp',
        label: 'Max Skin/Coils Temperature',
        unit: '°C',
        min: 0,
        max: 1000,
        step: 1,
        description: 'Maximum tube skin temperature'
    },
    {
        section: 'trends',
        name: 'avg_skin_coils_temp',
        label: 'Avg Skin/Coils Temperature',
        unit: '°C',
        min: 0,
        max: 1000,
        step: 1,
        description: 'Average tube skin temperature'
    },

    // CEMS Section
    {
        section: 'cems',
        name: 'dust_analyzer',
        label: 'Dust Analyzer',
        unit: 'mg/Nm³',
        min: 0,
        max: 1000,
        step: 0.01,
        description: 'Particulate matter concentration'
    },
    {
        section: 'cems',
        name: 'flue_gas_sox_analyzer',
        label: 'Flue Gas SOₓ Analyzer',
        unit: 'mg/Nm³',
        min: 0,
        max: 10000,
        step: 1,
        description: 'Sulfur oxides concentration'
    },
    {
        section: 'cems',
        name: 'flue_gas_nox_analyzer',
        label: 'Flue Gas NOₓ Analyzer',
        unit: 'mg/Nm³',
        min: 0,
        max: 1000,
        step: 1,
        description: 'Nitrogen oxides concentration'
    },
    {
        section: 'cems',
        name: 'flue_gas_co_analyzer',
        label: 'Flue Gas CO Analyzer',
        unit: 'mg/Nm³',
        min: 0,
        max: 1000,
        step: 1,
        description: 'Carbon monoxide concentration'
    },
    {
        section: 'cems',
        name: 'flue_gas_o2_analyzer',
        label: 'Flue Gas O₂ Analyzer',
        unit: 'Dry % Vol.',
        min: 0,
        max: 21,
        step: 0.01,
        description: 'Oxygen content in flue gas (dry basis)'
    },
    {
        section: 'cems',
        name: 'flue_gas_flow',
        label: 'Flue Gas Flow',
        unit: 'Nm³/h',
        min: 0,
        max: 100000,
        step: 1,
        description: 'Flue gas flow rate'
    },
    {
        section: 'cems',
        name: 'flue_gas_pressure',
        label: 'Flue Gas Pressure',
        unit: 'mbar',
        min: 0,
        max: 2000,
        step: 1,
        description: 'Flue gas pressure'
    },
    {
        section: 'cems',
        name: 'flue_gas_temp',
        label: 'Flue Gas Temperature',
        unit: '°C',
        min: 0,
        max: 1000,
        step: 1,
        description: 'Flue gas temperature (CEMS)'
    },

    // Constants Section
    {
        section: 'constants',
        name: 'sea_level_pressure',
        label: 'Sea Level Pressure',
        unit: 'hPa',
        min: 900,
        max: 1100,
        step: 0.01,
        description: 'Standard atmospheric pressure'
    },
    {
        section: 'constants',
        name: 'relative_humidity',
        label: 'Relative Humidity',
        unit: '%',
        min: 0,
        max: 100,
        step: 1,
        description: 'Ambient relative humidity'
    },
    {
        section: 'constants',
        name: 'altitude',
        label: 'Altitude',
        unit: 'm',
        min: -500,
        max: 5000,
        step: 1,
        description: 'Site elevation above sea level'
    },
    {
        section: 'constants',
        name: 'radiation_loss',
        label: 'Radiation Loss',
        unit: '%',
        min: 0,
        max: 10,
        step: 0.1,
        description: 'Estimated radiation heat loss percentage'
    }
];
