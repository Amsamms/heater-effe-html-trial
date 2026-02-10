
/**
 * Formula Statistics:
 * Total formulas: 406
 * Constants: 94
 * Simple references: 29
 * Conditionals (IF): 206
 * SUM operations: 27
 * Math functions: 2
 */

/**
 * Formula Specifications - Auto-generated from Python
 * Total Formulas: 406
 */

export const OUTPUT_SPECS = [
    {
        name: "molecular_weight",
        desc: "Molecular Weight",
        uom: "Kg/Kg mole",
        section: "Fuel data",
        row: 50,
        excel_formula: "=C464",
        computed_snapshot: 14.721108495178662
    },
    {
        name: "lower_heating_value",
        desc: "Lower Heating Value",
        uom: "Kcal/Kg",
        section: "Fuel data",
        row: 51,
        excel_formula: "=C190",
        computed_snapshot: 12481.056546241161
    },
    {
        name: "lower_heating_value_nm3",
        desc: "Lower Heating Value",
        uom: "Kcal/NM3",
        section: "Fuel data",
        row: 52,
        excel_formula: "=C51*C50/22.414",
        computed_snapshot: 8197.33146924583
    },
    {
        name: "ghg_Ton CO2/Kg Fuel",
        desc: "GHG",
        uom: "Ton CO2/Kg Fuel",
        section: "Fuel data",
        row: 53,
        excel_formula: "=C508",
        computed_snapshot: 0.0026997287877411334
    },
    {
        name: "ghg_Ton CO2/Nm3 Fuel",
        desc: "GHG",
        uom: "Ton CO2/Nm3 Fuel",
        section: "Fuel data",
        row: 54,
        excel_formula: "=C509",
        computed_snapshot: 0.0018721113284108143
    },
    {
        name: "ghg_Ton CO2/Gcal Fuel",
        desc: "GHG",
        uom: "Ton CO2/Gcal Fuel",
        section: "Fuel data",
        row: 55,
        excel_formula: "=C510",
        computed_snapshot: 0.2252116851952069
    },
    {
        name: "flue_gas_acid_dewpoint",
        desc: "Flue Gas Acid dewpoint",
        uom: "\u00b0C",
        section: "Fuel data",
        row: 56,
        excel_formula: "=C505",
        computed_snapshot: 94.37477113621881
    },
    {
        name: "excess_air",
        desc: "Excess Air",
        uom: "%",
        section: "Heater performance Based on Wet Analyzer",
        row: 59,
        excel_formula: "=C366",
        computed_snapshot: 25.586438900926286
    },
    {
        name: "thermal_efficiency",
        desc: "Thermal Efficiency",
        uom: "%",
        section: "Heater performance Based on Wet Analyzer",
        row: 60,
        excel_formula: "=C409",
        computed_snapshot: 86.97263442103639
    },
    {
        name: "fuel_efficiency",
        desc: "Fuel  Efficiency",
        uom: "%",
        section: "Heater performance Based on Wet Analyzer",
        row: 61,
        excel_formula: "=C411",
        computed_snapshot: 87.50222394974901
    },
    {
        name: "heater_librated_heat",
        desc: "Heater Librated Heat",
        uom: "=Gcal/h",
        section: "Heater performance Based on Wet Analyzer",
        row: 62,
        excel_formula: "=C420",
        computed_snapshot: 7.240932206765787
    },
    {
        name: "absorbed_duty",
        desc: "Absorbed Duty",
        uom: "=Gcal/h",
        section: "Heater performance Based on Wet Analyzer",
        row: 63,
        excel_formula: "=C421",
        computed_snapshot: 6.297629496865491
    },
    {
        name: "radiant_duty",
        desc: "Radiant Duty",
        uom: "=Gcal/h",
        section: "Heater performance Based on Wet Analyzer",
        row: 64,
        excel_formula: "=C423",
        computed_snapshot: 4.6341509956091755
    },
    {
        name: "convection_duty",
        desc: "Convection Duty",
        uom: "=Gcal/h",
        section: "Heater performance Based on Wet Analyzer",
        row: 65,
        excel_formula: "=C425",
        computed_snapshot: 1.6634785012563151
    },
    {
        name: "flue_gas_flow",
        desc: "Flue Gas Flow",
        uom: "Nm3/h",
        section: "Heater performance Based on Wet Analyzer",
        row: 66,
        excel_formula: "=C529",
        computed_snapshot: 10777.249175438252
    },
    {
        name: "ghg_rate",
        desc: "GHG Rate",
        uom: "Ton CO2/h",
        section: "Heater performance Based on Wet Analyzer",
        row: 67,
        excel_formula: "=C511",
        computed_snapshot: 1.566257876988374
    },
    {
        name: "expected_o2_dry_analyzer",
        desc: "Expected O2 Dry Analyzer",
        uom: "Mole %",
        section: "Heater performance Based on Wet Analyzer",
        row: 68,
        excel_formula: "=C528/(C528+C527+C526)*100",
        computed_snapshot: 4.21300402091054
    },
    {
        name: "excess_air_dry",
        desc: "Excess Air",
        uom: "%",
        section: "Heater performance Based on Dry Analyzer",
        row: 71,
        excel_formula: "=C370",
        computed_snapshot: 31.11948499074093
    },
    {
        name: "thermal_efficiency_dry",
        desc: "Thermal Efficiency",
        uom: "%",
        section: "Heater performance Based on Dry Analyzer",
        row: 72,
        excel_formula: "=C413",
        computed_snapshot: 86.97489765435608
    },
    {
        name: "fuel_efficiency_dry",
        desc: "Fuel  Efficiency",
        uom: "%",
        section: "Heater performance Based on Dry Analyzer",
        row: 73,
        excel_formula: "=C415",
        computed_snapshot: 87.51970568946476
    },
    {
        name: "heater_librated_heat_dry",
        desc: "Heater Librated Heat",
        uom: "Gcal/hr",
        section: "Heater performance Based on Dry Analyzer",
        row: 74,
        excel_formula: "=C420",
        computed_snapshot: 7.240932206765787
    },
    {
        name: "absorbed_duty_dry",
        desc: "Absorbed Duty",
        uom: "Gcal/hr",
        section: "Heater performance Based on Dry Analyzer",
        row: 75,
        excel_formula: "=C422",
        computed_snapshot: 6.297793376055851
    },
    {
        name: "radiant_duty_dry",
        desc: "Radiant Duty",
        uom: "Gcal/hr",
        section: "Heater performance Based on Dry Analyzer",
        row: 76,
        excel_formula: "=C424",
        computed_snapshot: 4.57091315651099
    },
    {
        name: "convection_duty_dry",
        desc: "Convection Duty",
        uom: "Gcal/hr",
        section: "Heater performance Based on Dry Analyzer",
        row: 77,
        excel_formula: "=C426",
        computed_snapshot: 1.726880219544861
    },
    {
        name: "flue_gas_flow_rate",
        desc: "Flue Gas Flow Rate",
        uom: "Nm3/h",
        section: "Heater performance Based on Dry Analyzer",
        row: 78,
        excel_formula: "=C542",
        computed_snapshot: 1757.825757318079
    },
    {
        name: "ghg_rate_dry",
        desc: "GHG Rate",
        uom: "Ton CO2/h",
        section: "Heater performance Based on Dry Analyzer",
        row: 79,
        excel_formula: "=C67",
        computed_snapshot: 1.566257876988374
    },
    {
        name: "expected_o2_wet_analyzer",
        desc: "Expected O2 Wet Analyzer",
        uom: "Mole %",
        section: "Heater performance Based on Dry Analyzer",
        row: 80,
        excel_formula: "=C545/C546*100",
        computed_snapshot: 4.121824942343213
    },
    {
        name: "actual_air_pressur",
        desc: "Actual Air Pressur",
        uom: "hPa",
        section: "Calculations",
        row: 85,
        excel_formula: "=IF(C42=\"\",\"\",C42*EXP(-9.80665*0.0289644*C44/(8.31432*(C5+273.16))))",
        computed_snapshot: 1013
    },
    {
        name: "stuaration_vapor_pressure",
        desc: "Stuaration vapor pressure",
        uom: "Pa",
        section: "Calculations",
        row: 86,
        excel_formula: "=IF(C42=\"\",\"\",610.78*10^(7.5*C5/(C5+237.3)))",
        computed_snapshot: 3167.489286056397
    },
    {
        name: "water_vapor_pressure",
        desc: "Water vapor pressure",
        uom: "Pa",
        section: "Calculations",
        row: 87,
        excel_formula: "=IF(C42=\"\",\"\",C86*C43/100)",
        computed_snapshot: 1583.7446430281984
    },
    {
        name: "water_vapor_pressure_mbar",
        desc: "Water vapor pressure",
        uom: "mbar",
        section: "Calculations",
        row: 88,
        excel_formula: "=C87/100",
        computed_snapshot: 18.89
    },
    {
        name: "stack_temp_before_damper_calculated",
        desc: "Stack Temp. Before Damper Calculated",
        uom: "R",
        section: "Calculations",
        row: 89,
        excel_formula: "=IF(C7=\"\",\"\",C7*9/5+491.67)",
        computed_snapshot: 925.5948035430908
    },
    {
        name: "bwt_temp_calculated",
        desc: "BWT Temp Calculated",
        uom: "R",
        section: "Calculations",
        row: 90,
        excel_formula: "=IF(C8=\"\",\"\",C8*9/5+491.67)",
        computed_snapshot: 1702.646010131836
    },
    {
        name: "air_temperature_calculated",
        desc: "Air Temperature calculated",
        uom: "\u00b0F",
        section: "Calculations",
        row: 91,
        excel_formula: "=C5*1.8+32",
        computed_snapshot: 77
    },
    {
        name: "air_temperature",
        desc: "Air Temperature",
        uom: "\u00b0R",
        section: "Calculations",
        row: 92,
        excel_formula: "=IF(C5=\"\",\"\",C5*9/5+491.67)",
        computed_snapshot: 536.6700000000001
    },
    {
        name: "c1",
        desc: "C1",
        uom: "% mol",
        section: "Fuel Gas Composition",
        row: 95,
        excel_formula: "=C10/SUM($C$10:$C$25)*100",
        computed_snapshot: 33.47273122572164
    },
    {
        name: "c2",
        desc: "C2",
        uom: "% mol",
        section: "Fuel Gas Composition",
        row: 96,
        excel_formula: "=C11/SUM($C$10:$C$25)*100",
        computed_snapshot: 8.800129491756776
    },
    {
        name: "c2_fuel_gas",
        desc: "C2=",
        uom: "% mol",
        section: "Fuel Gas Composition",
        row: 97,
        excel_formula: "=C12/SUM($C$10:$C$25)*100",
        computed_snapshot: 0
    },
    {
        name: "c3",
        desc: "C3",
        uom: "% mol",
        section: "Fuel Gas Composition",
        row: 98,
        excel_formula: "=C13/SUM($C$10:$C$25)*100",
        computed_snapshot: 5.944501813662963
    },
    {
        name: "c3_fuel_gas",
        desc: "C3=",
        uom: "% mol",
        section: "Fuel Gas Composition",
        row: 99,
        excel_formula: "=C14/SUM($C$10:$C$25)*100",
        computed_snapshot: 0
    },
    {
        name: "i_c4",
        desc: "i-C4",
        uom: "% mol",
        section: "Fuel Gas Composition",
        row: 100,
        excel_formula: "=C15/SUM($C$10:$C$25)*100",
        computed_snapshot: 2.439145683343124
    },
    {
        name: "n_c4",
        desc: "n-C4",
        uom: "% mol",
        section: "Fuel Gas Composition",
        row: 101,
        excel_formula: "=C16/SUM($C$10:$C$25)*100",
        computed_snapshot: 2.2769544751939983
    },
    {
        name: "c4",
        desc: "C4=",
        uom: "% mol",
        section: "Fuel Gas Composition",
        row: 102,
        excel_formula: "=C17/SUM($C$10:$C$25)*100",
        computed_snapshot: 0
    },
    {
        name: "c5",
        desc: "C5",
        uom: "% mol",
        section: "Fuel Gas Composition",
        row: 103,
        excel_formula: "=C18/SUM($C$10:$C$25)*100",
        computed_snapshot: 0.49109421659751423
    },
    {
        name: "c6",
        desc: "C6+",
        uom: "% mol",
        section: "Fuel Gas Composition",
        row: 104,
        excel_formula: "=C19/SUM($C$10:$C$25)*100",
        computed_snapshot: 0
    },
    {
        name: "n2",
        desc: "N2",
        uom: "% mol",
        section: "Fuel Gas Composition",
        row: 105,
        excel_formula: "=C20/SUM($C$10:$C$25)*100",
        computed_snapshot: 0
    },
    {
        name: "h2",
        desc: "H2",
        uom: "% mol",
        section: "Fuel Gas Composition",
        row: 106,
        excel_formula: "=C21/SUM($C$10:$C$25)*100",
        computed_snapshot: 46.458612725996716
    },
    {
        name: "v_02_argon",
        desc: "02/Argon",
        uom: "% mol",
        section: "Fuel Gas Composition",
        row: 107,
        excel_formula: "=C22/SUM($C$10:$C$25)*100",
        computed_snapshot: 0
    },
    {
        name: "co",
        desc: "CO",
        uom: "% mol",
        section: "Fuel Gas Composition",
        row: 108,
        excel_formula: "=C23/SUM($C$10:$C$25)*100",
        computed_snapshot: 0
    },
    {
        name: "co2",
        desc: "CO2",
        uom: "% mol",
        section: "Fuel Gas Composition",
        row: 109,
        excel_formula: "=C24/SUM($C$10:$C$25)*100",
        computed_snapshot: 0.11677198173640109
    },
    {
        name: "h2s",
        desc: "H2S",
        uom: "% mol",
        section: "Fuel Gas Composition",
        row: 110,
        excel_formula: "=C25/SUM($C$10:$C$25)*100",
        computed_snapshot: 5.838599086820055e-05
    },
    {
        name: "total",
        desc: "Total",
        uom: null,
        section: "Fuel Gas Composition",
        row: 111,
        excel_formula: "=IF(C95=\"\",\"\",SUM(C95:C110))",
        computed_snapshot: 100.00000000000001
    },
    {
        name: "c1_mw",
        desc: "C1",
        uom: "kg/kg mole",
        section: "MW",
        row: 115,
        excel_formula: "=16.043",
        computed_snapshot: 16.043
    },
    {
        name: "c2_mw",
        desc: "C2",
        uom: "kg/kg mole",
        section: "MW",
        row: 116,
        excel_formula: "=30.07",
        computed_snapshot: 30.07
    },
    {
        name: "c2_unsat_mw",
        desc: "C2=",
        uom: "kg/kg mole",
        section: "MW",
        row: 117,
        excel_formula: "=28.054",
        computed_snapshot: 28.054
    },
    {
        name: "c3_mw",
        desc: "C3",
        uom: "kg/kg mole",
        section: "MW",
        row: 118,
        excel_formula: "=44.097",
        computed_snapshot: 44.097
    },
    {
        name: "c3_unsat_mw",
        desc: "C3=",
        uom: "kg/kg mole",
        section: "MW",
        row: 119,
        excel_formula: "=42.081",
        computed_snapshot: 42.081
    },
    {
        name: "i_c4_mw",
        desc: "i-C4",
        uom: "kg/kg mole",
        section: "MW",
        row: 120,
        excel_formula: "=58.124",
        computed_snapshot: 58.124
    },
    {
        name: "n_c4_mw",
        desc: "n-C4",
        uom: "kg/kg mole",
        section: "MW",
        row: 121,
        excel_formula: "=58.124",
        computed_snapshot: 58.124
    },
    {
        name: "c4_mw",
        desc: "C4=",
        uom: "kg/kg mole",
        section: "MW",
        row: 122,
        excel_formula: "=56.108",
        computed_snapshot: 56.108
    },
    {
        name: "c5_mw",
        desc: "C5",
        uom: "kg/kg mole",
        section: "MW",
        row: 123,
        excel_formula: "=72.151",
        computed_snapshot: 72.151
    },
    {
        name: "c6_mw",
        desc: "C6+",
        uom: "kg/kg mole",
        section: "MW",
        row: 124,
        excel_formula: "=86.178",
        computed_snapshot: 86.178
    },
    {
        name: "n2_mw",
        desc: "N2",
        uom: "kg/kg mole",
        section: "MW",
        row: 125,
        excel_formula: "=28.013",
        computed_snapshot: 28.013
    },
    {
        name: "h2_mw",
        desc: "H2",
        uom: "kg/kg mole",
        section: "MW",
        row: 126,
        excel_formula: "=2.016",
        computed_snapshot: 2.016
    },
    {
        name: "v_02_argon_mw",
        desc: "02/Argon",
        uom: "kg/kg mole",
        section: "MW",
        row: 127,
        excel_formula: "=31.999",
        computed_snapshot: 31.999
    },
    {
        name: "co_mw",
        desc: "CO",
        uom: "kg/kg mole",
        section: "MW",
        row: 128,
        excel_formula: "=28.01",
        computed_snapshot: 28.01
    },
    {
        name: "co2_mw",
        desc: "CO2",
        uom: "kg/kg mole",
        section: "MW",
        row: 129,
        excel_formula: "=44.01",
        computed_snapshot: 44.01
    },
    {
        name: "h2s_mw",
        desc: "H2S",
        uom: "kg/kg mole",
        section: "MW",
        row: 130,
        excel_formula: "=34.076",
        computed_snapshot: 34.076
    },
    {
        name: "c1_mass_kg",
        desc: "C1",
        uom: "kg",
        section: "( 1 X 2 ) - Total Mass (kg)",
        row: 134,
        excel_formula: "=IF(C95=\"\",\"\",C95*C115/100)",
        computed_snapshot: 5.3700302705425225
    },
    {
        name: "c2_mass_kg",
        desc: "C2",
        uom: "kg",
        section: "( 1 X 2 ) - Total Mass (kg)",
        row: 135,
        excel_formula: "=IF(C96=\"\",\"\",C96*C116/100)",
        computed_snapshot: 2.6461989381712625
    },
    {
        name: "c2_unsat_mass_kg",
        desc: "C2=",
        uom: "kg",
        section: "( 1 X 2 ) - Total Mass (kg)",
        row: 136,
        excel_formula: "=IF(C97=\"\",\"\",C97*C117/100)",
        computed_snapshot: 0
    },
    {
        name: "c3_mass_kg",
        desc: "C3",
        uom: "kg",
        section: "( 1 X 2 ) - Total Mass (kg)",
        row: 137,
        excel_formula: "=IF(C98=\"\",\"\",C98*C118/100)",
        computed_snapshot: 2.6213469647709564
    },
    {
        name: "c3_unsat_mass_kg",
        desc: "C3=",
        uom: "kg",
        section: "( 1 X 2 ) - Total Mass (kg)",
        row: 138,
        excel_formula: "=IF(C99=\"\",\"\",C99*C119/100)",
        computed_snapshot: 0
    },
    {
        name: "i_c4_mass_kg",
        desc: "i-C4",
        uom: "kg",
        section: "( 1 X 2 ) - Total Mass (kg)",
        row: 139,
        excel_formula: "=IF(C100=\"\",\"\",C100*C120/100)",
        computed_snapshot: 1.4177290369863575
    },
    {
        name: "n_c4_mass_kg",
        desc: "n-C4",
        uom: "kg",
        section: "( 1 X 2 ) - Total Mass (kg)",
        row: 140,
        excel_formula: "=IF(C101=\"\",\"\",C101*C121/100)",
        computed_snapshot: 1.3234570191617596
    },
    {
        name: "c4_mass_kg",
        desc: "C4=",
        uom: "kg",
        section: "( 1 X 2 ) - Total Mass (kg)",
        row: 141,
        excel_formula: "=IF(C102=\"\",\"\",C102*C122/100)",
        computed_snapshot: 0
    },
    {
        name: "c5_mass_kg",
        desc: "C5",
        uom: "kg",
        section: "( 1 X 2 ) - Total Mass (kg)",
        row: 142,
        excel_formula: "=IF(C103=\"\",\"\",C103*C123/100)",
        computed_snapshot: 0.3543293882172725
    },
    {
        name: "c6_mass_kg",
        desc: "C6+",
        uom: "kg",
        section: "( 1 X 2 ) - Total Mass (kg)",
        row: 143,
        excel_formula: "=IF(C104=\"\",\"\",C104*C124/100)",
        computed_snapshot: 0
    },
    {
        name: "n2_mass_kg",
        desc: "N2",
        uom: "kg",
        section: "( 1 X 2 ) - Total Mass (kg)",
        row: 144,
        excel_formula: "=IF(C105=\"\",\"\",C105*C125/100)",
        computed_snapshot: 0
    },
    {
        name: "h2_mass_kg",
        desc: "H2",
        uom: "kg",
        section: "( 1 X 2 ) - Total Mass (kg)",
        row: 145,
        excel_formula: "=IF(C106=\"\",\"\",C106*C126/100)",
        computed_snapshot: 0.9366056325560937
    },
    {
        name: "v_02_argon_mass_kg",
        desc: "02/Argon",
        uom: "kg",
        section: "( 1 X 2 ) - Total Mass (kg)",
        row: 146,
        excel_formula: "=IF(C107=\"\",\"\",C107*C127/100)",
        computed_snapshot: 0
    },
    {
        name: "co_mass_kg",
        desc: "CO",
        uom: "kg",
        section: "( 1 X 2 ) - Total Mass (kg)",
        row: 147,
        excel_formula: "=IF(C108=\"\",\"\",C108*C128/100)",
        computed_snapshot: 0
    },
    {
        name: "co2_mass_kg",
        desc: "CO2",
        uom: "kg",
        section: "( 1 X 2 ) - Total Mass (kg)",
        row: 148,
        excel_formula: "=IF(C109=\"\",\"\",C109*C129/100)",
        computed_snapshot: 0.05139134916219012
    },
    {
        name: "h2s_mass_kg",
        desc: "H2S",
        uom: "kg",
        section: "( 1 X 2 ) - Total Mass (kg)",
        row: 149,
        excel_formula: "=IF(C110=\"\",\"\",C110*C130/100)",
        computed_snapshot: 1.989561024824802e-05
    },
    {
        name: "total_mass_kg",
        desc: "Total",
        uom: "kg Fuel",
        section: "( 1 X 2 ) - Total Mass (kg)",
        row: 150,
        excel_formula: "=IF(C134=\"\",\"\",SUM(C134:C149))",
        computed_snapshot: 14.721108495178665
    },
    {
        name: "c1_row_154",
        desc: "C1",
        uom: "kcal / kg",
        section: "Net Heating Value ( kcal/kg )",
        row: 154,
        excel_formula: "=11949.4444444444",
        computed_snapshot: 11949.4444444444
    },
    {
        name: "c2_row_155",
        desc: "C2",
        uom: "kcal / kg",
        section: "Net Heating Value ( kcal/kg )",
        row: 155,
        excel_formula: "=11348.3333333333",
        computed_snapshot: 11348.3333333333
    },
    {
        name: "c2_row_156",
        desc: "C2=",
        uom: "kcal / kg",
        section: "Net Heating Value ( kcal/kg )",
        row: 156,
        excel_formula: "=11263.8888888889",
        computed_snapshot: 11263.8888888889
    },
    {
        name: "c3_row_157",
        desc: "C3",
        uom: "kcal / kg",
        section: "Net Heating Value ( kcal/kg )",
        row: 157,
        excel_formula: "=11066.6666666667",
        computed_snapshot: 11066.6666666667
    },
    {
        name: "c3_row_158",
        desc: "C3=",
        uom: "kcal / kg",
        section: "Net Heating Value ( kcal/kg )",
        row: 158,
        excel_formula: "=10930.5555555556",
        computed_snapshot: 10930.5555555556
    },
    {
        name: "i_c4_row_159",
        desc: "i-C4",
        uom: "kcal / kg",
        section: "Net Heating Value ( kcal/kg )",
        row: 159,
        excel_formula: "=10885.5555555556",
        computed_snapshot: 10885.5555555556
    },
    {
        name: "n_c4_row_160",
        desc: "n-C4",
        uom: "kcal / kg",
        section: "Net Heating Value ( kcal/kg )",
        row: 160,
        excel_formula: "=10920",
        computed_snapshot: 10920
    },
    {
        name: "c4_row_161",
        desc: "C4=",
        uom: "kcal / kg",
        section: "Net Heating Value ( kcal/kg )",
        row: 161,
        excel_formula: "=10816.111111",
        computed_snapshot: 10816.111111
    },
    {
        name: "c5_row_162",
        desc: "C5",
        uom: "kcal / kg",
        section: "Net Heating Value ( kcal/kg )",
        row: 162,
        excel_formula: "=10742.2222222222",
        computed_snapshot: 10742.2222222222
    },
    {
        name: "c6_row_163",
        desc: "C6+",
        uom: "kcal / kg",
        section: "Net Heating Value ( kcal/kg )",
        row: 163,
        excel_formula: "=10685",
        computed_snapshot: 10685
    },
    {
        name: "n2_row_164",
        desc: "N2",
        uom: "kcal / kg",
        section: "Net Heating Value ( kcal/kg )",
        row: 164,
        excel_formula: "=0",
        computed_snapshot: 0
    },
    {
        name: "h2_row_165",
        desc: "H2",
        uom: "kcal / kg",
        section: "Net Heating Value ( kcal/kg )",
        row: 165,
        excel_formula: "=28651.6666666667",
        computed_snapshot: 28651.6666666667
    },
    {
        name: "v_02_argon_row_166",
        desc: "02/Argon",
        uom: "kcal / kg",
        section: "Net Heating Value ( kcal/kg )",
        row: 166,
        excel_formula: "=0",
        computed_snapshot: 0
    },
    {
        name: "co_row_167",
        desc: "CO",
        uom: "kcal / kg",
        section: "Net Heating Value ( kcal/kg )",
        row: 167,
        excel_formula: "=2413.333333",
        computed_snapshot: 2413.333333
    },
    {
        name: "co2_row_168",
        desc: "CO2",
        uom: "kcal / kg",
        section: "Net Heating Value ( kcal/kg )",
        row: 168,
        excel_formula: "=0",
        computed_snapshot: 0
    },
    {
        name: "h2s_row_169",
        desc: "H2S",
        uom: "kcal / kg",
        section: "Net Heating Value ( kcal/kg )",
        row: 169,
        excel_formula: "=3630",
        computed_snapshot: 3630
    },
    {
        name: "c1_row_173",
        desc: "C1",
        uom: "kcal",
        section: "( 3 X 4 ) - Heating Value ( kcal )",
        row: 173,
        excel_formula: "=IF(C134=\"\",\"\",C134*C154)",
        computed_snapshot: 64168.878382832605
    },
    {
        name: "c2_row_174",
        desc: "C2",
        uom: "kcal",
        section: "( 3 X 4 ) - Heating Value ( kcal )",
        row: 174,
        excel_formula: "=IF(C135=\"\",\"\",C135*C155)",
        computed_snapshot: 30029.94761668012
    },
    {
        name: "c2_row_175",
        desc: "C2=",
        uom: "kcal",
        section: "( 3 X 4 ) - Heating Value ( kcal )",
        row: 175,
        excel_formula: "=IF(C136=\"\",\"\",C136*C156)",
        computed_snapshot: 0
    },
    {
        name: "c3_row_176",
        desc: "C3",
        uom: "kcal",
        section: "( 3 X 4 ) - Heating Value ( kcal )",
        row: 176,
        excel_formula: "=IF(C137=\"\",\"\",C137*C157)",
        computed_snapshot: 29009.57307679867
    },
    {
        name: "c3_row_177",
        desc: "C3=",
        uom: "kcal",
        section: "( 3 X 4 ) - Heating Value ( kcal )",
        row: 177,
        excel_formula: "=IF(C138=\"\",\"\",C138*C158)",
        computed_snapshot: 0
    },
    {
        name: "i_c4_row_178",
        desc: "i-C4",
        uom: "kcal",
        section: "( 3 X 4 ) - Heating Value ( kcal )",
        row: 178,
        excel_formula: "=IF(C139=\"\",\"\",C139*C159)",
        computed_snapshot: 15432.768194839335
    },
    {
        name: "n_c4_row_179",
        desc: "n-C4",
        uom: "kcal",
        section: "( 3 X 4 ) - Heating Value ( kcal )",
        row: 179,
        excel_formula: "=IF(C140=\"\",\"\",C140*C160)",
        computed_snapshot: 14452.150649246416
    },
    {
        name: "c4_row_180",
        desc: "C4=",
        uom: "kcal",
        section: "( 3 X 4 ) - Heating Value ( kcal )",
        row: 180,
        excel_formula: "=IF(C141=\"\",\"\",C141*C161)",
        computed_snapshot: 0
    },
    {
        name: "c5_row_181",
        desc: "C5",
        uom: "kcal",
        section: "( 3 X 4 ) - Heating Value ( kcal )",
        row: 181,
        excel_formula: "=IF(C142=\"\",\"\",C142*C162)",
        computed_snapshot: 3806.285028093982
    },
    {
        name: "c6_row_182",
        desc: "C6+",
        uom: "kcal",
        section: "( 3 X 4 ) - Heating Value ( kcal )",
        row: 182,
        excel_formula: "=IF(C143=\"\",\"\",C143*C163)",
        computed_snapshot: 0
    },
    {
        name: "n2_row_183",
        desc: "N2",
        uom: "kcal",
        section: "( 3 X 4 ) - Heating Value ( kcal )",
        row: 183,
        excel_formula: "=IF(C144=\"\",\"\",C144*C164)",
        computed_snapshot: 0
    },
    {
        name: "h2_row_184",
        desc: "H2",
        uom: "kcal",
        section: "( 3 X 4 ) - Heating Value ( kcal )",
        row: 184,
        excel_formula: "=IF(C145=\"\",\"\",C145*C165)",
        computed_snapshot: 26835.31238211971
    },
    {
        name: "v_02_argon_row_185",
        desc: "02/Argon",
        uom: "kcal",
        section: "( 3 X 4 ) - Heating Value ( kcal )",
        row: 185,
        excel_formula: "=IF(C146=\"\",\"\",C146*C166)",
        computed_snapshot: 0
    },
    {
        name: "co_row_186",
        desc: "CO",
        uom: "kcal",
        section: "( 3 X 4 ) - Heating Value ( kcal )",
        row: 186,
        excel_formula: "=IF(C147=\"\",\"\",C147*C167)",
        computed_snapshot: 0
    },
    {
        name: "co2_row_187",
        desc: "CO2",
        uom: "kcal",
        section: "( 3 X 4 ) - Heating Value ( kcal )",
        row: 187,
        excel_formula: "=IF(C148=\"\",\"\",C148*C168)",
        computed_snapshot: 0
    },
    {
        name: "h2s_row_188",
        desc: "H2S",
        uom: "kcal",
        section: "( 3 X 4 ) - Heating Value ( kcal )",
        row: 188,
        excel_formula: "=IF(C149=\"\",\"\",C149*C169)",
        computed_snapshot: 0.07222106520114031
    },
    {
        name: "total_row_189",
        desc: "Total",
        uom: "kcal",
        section: "( 3 X 4 ) - Heating Value ( kcal )",
        row: 189,
        excel_formula: "=IF(C173=\"\",\"\",SUM(C173:C188))",
        computed_snapshot: 183734.98755167605
    },
    {
        name: "total_per_kg_of_fuel_hl",
        desc: "Total per kg of Fuel hL",
        uom: "kcal / kg",
        section: "( 3 X 4 ) - Heating Value ( kcal )",
        row: 190,
        excel_formula: "=IF(C189=\"\",\"\",C189/C150)",
        computed_snapshot: 12481.056546241161
    },
    {
        name: "c1_air_required_total",
        desc: "C1",
        uom: "kg of Air/kg",
        section: "Air Required ( kg of Air / kg )",
        row: 194,
        excel_formula: "=17.24",
        computed_snapshot: 17.24
    },
    {
        name: "c2_air_required_total",
        desc: "C2",
        uom: "kg of Air/kg",
        section: "Air Required ( kg of Air / kg )",
        row: 195,
        excel_formula: "=16.09",
        computed_snapshot: 16.09
    },
    {
        name: "c2_unsat_air_required_kg",
        desc: "C2=",
        uom: "kg of Air/kg",
        section: "Air Required ( kg of Air / kg )",
        row: 196,
        excel_formula: "=14.79",
        computed_snapshot: 14.79
    },
    {
        name: "c3_air_required_total",
        desc: "C3",
        uom: "kg of Air/kg",
        section: "Air Required ( kg of Air / kg )",
        row: 197,
        excel_formula: "=15.68",
        computed_snapshot: 15.68
    },
    {
        name: "c3_unsat_air_required_kg",
        desc: "C3=",
        uom: "kg of Air/kg",
        section: "Air Required ( kg of Air / kg )",
        row: 198,
        excel_formula: "=14.79",
        computed_snapshot: 14.79
    },
    {
        name: "i_c4_air_required_total",
        desc: "i-C4",
        uom: "kg of Air/kg",
        section: "Air Required ( kg of Air / kg )",
        row: 199,
        excel_formula: "=15.46",
        computed_snapshot: 15.46
    },
    {
        name: "n_c4_air_required_total",
        desc: "n-C4",
        uom: "kg of Air/kg",
        section: "Air Required ( kg of Air / kg )",
        row: 200,
        excel_formula: "=15.46",
        computed_snapshot: 15.46
    },
    {
        name: "c4_air_required_total",
        desc: "C4=",
        uom: "kg of Air/kg",
        section: "Air Required ( kg of Air / kg )",
        row: 201,
        excel_formula: "=14.79",
        computed_snapshot: 14.79
    },
    {
        name: "c5_air_required_total",
        desc: "C5",
        uom: "kg of Air/kg",
        section: "Air Required ( kg of Air / kg )",
        row: 202,
        excel_formula: "=15.33",
        computed_snapshot: 15.33
    },
    {
        name: "c6_air_required_total",
        desc: "C6+",
        uom: "kg of Air/kg",
        section: "Air Required ( kg of Air / kg )",
        row: 203,
        excel_formula: "=15.24",
        computed_snapshot: 15.24
    },
    {
        name: "n2_air_required_total",
        desc: "N2",
        uom: "kg of Air/kg",
        section: "Air Required ( kg of Air / kg )",
        row: 204,
        excel_formula: "=0",
        computed_snapshot: 0
    },
    {
        name: "h2_air_required_total",
        desc: "H2",
        uom: "kg of Air/kg",
        section: "Air Required ( kg of Air / kg )",
        row: 205,
        excel_formula: "=34.29",
        computed_snapshot: 34.29
    },
    {
        name: "v_02_argon_air_required_total",
        desc: "02/Argon",
        uom: "kg of Air/kg",
        section: "Air Required ( kg of Air / kg )",
        row: 206,
        excel_formula: "=-4.32",
        computed_snapshot: -4.32
    },
    {
        name: "co_air_required_total",
        desc: "CO",
        uom: "kg of Air/kg",
        section: "Air Required ( kg of Air / kg )",
        row: 207,
        excel_formula: "=2.47",
        computed_snapshot: 2.47
    },
    {
        name: "co2_air_required_total",
        desc: "CO2",
        uom: "kg of Air/kg",
        section: "Air Required ( kg of Air / kg )",
        row: 208,
        excel_formula: "=0",
        computed_snapshot: 0
    },
    {
        name: "h2s_air_required_total",
        desc: "H2S",
        uom: "kg of Air/kg",
        section: "Air Required ( kg of Air / kg )",
        row: 209,
        excel_formula: "=6.08",
        computed_snapshot: 6.08
    },
    {
        name: "c1_air_required_total_total_kg",
        desc: "C1",
        uom: "kg of Air",
        section: "( 3 X 6 ) - Air Required ( kg )",
        row: 213,
        excel_formula: "=IF(C134=\"\",\"\",C134*C194)",
        computed_snapshot: 92.57932186415307
    },
    {
        name: "c2_air_required_total_total_kg",
        desc: "C2",
        uom: "kg of Air",
        section: "( 3 X 6 ) - Air Required ( kg )",
        row: 214,
        excel_formula: "=IF(C135=\"\",\"\",C135*C195)",
        computed_snapshot: 42.57734091517561
    },
    {
        name: "c2_unsat_air_required_total",
        desc: "C2=",
        uom: "kg of Air",
        section: "( 3 X 6 ) - Air Required ( kg )",
        row: 215,
        excel_formula: "=IF(C136=\"\",\"\",C136*C196)",
        computed_snapshot: 0
    },
    {
        name: "c3_air_required_total_total_kg",
        desc: "C3",
        uom: "kg of Air",
        section: "( 3 X 6 ) - Air Required ( kg )",
        row: 216,
        excel_formula: "=IF(C137=\"\",\"\",C137*C197)",
        computed_snapshot: 41.102720407608594
    },
    {
        name: "c3_unsat_air_required_total",
        desc: "C3=",
        uom: "kg of Air",
        section: "( 3 X 6 ) - Air Required ( kg )",
        row: 217,
        excel_formula: "=IF(C138=\"\",\"\",C138*C198)",
        computed_snapshot: 0
    },
    {
        name: "i_c4_air_required_total_total_kg",
        desc: "i-C4",
        uom: "kg of Air",
        section: "( 3 X 6 ) - Air Required ( kg )",
        row: 218,
        excel_formula: "=IF(C139=\"\",\"\",C139*C199)",
        computed_snapshot: 21.918090911809088
    },
    {
        name: "n_c4_air_required_total_total_kg",
        desc: "n-C4",
        uom: "kg of Air",
        section: "( 3 X 6 ) - Air Required ( kg )",
        row: 219,
        excel_formula: "=IF(C140=\"\",\"\",C140*C200)",
        computed_snapshot: 20.460645516240806
    },
    {
        name: "c4_air_required_total_total_kg",
        desc: "C4=",
        uom: "kg of Air",
        section: "( 3 X 6 ) - Air Required ( kg )",
        row: 220,
        excel_formula: "=IF(C141=\"\",\"\",C141*C201)",
        computed_snapshot: 0
    },
    {
        name: "c5_air_required_total_total_kg",
        desc: "C5",
        uom: "kg of Air",
        section: "( 3 X 6 ) - Air Required ( kg )",
        row: 221,
        excel_formula: "=IF(C142=\"\",\"\",C142*C202)",
        computed_snapshot: 5.431869521370787
    },
    {
        name: "c6_air_required_total_total_kg",
        desc: "C6+",
        uom: "kg of Air",
        section: "( 3 X 6 ) - Air Required ( kg )",
        row: 222,
        excel_formula: "=IF(C143=\"\",\"\",C143*C203)",
        computed_snapshot: 0
    },
    {
        name: "n2_air_required_total_total_kg",
        desc: "N2",
        uom: "kg of Air",
        section: "( 3 X 6 ) - Air Required ( kg )",
        row: 223,
        excel_formula: "=IF(C144=\"\",\"\",C144*C204)",
        computed_snapshot: 0
    },
    {
        name: "h2_air_required_total_total_kg",
        desc: "H2",
        uom: "kg of Air",
        section: "( 3 X 6 ) - Air Required ( kg )",
        row: 224,
        excel_formula: "=IF(C145=\"\",\"\",C145*C205)",
        computed_snapshot: 32.11620714034845
    },
    {
        name: "v_02_argon_air_required_total_total_kg",
        desc: "02/Argon",
        uom: "kg of Air",
        section: "( 3 X 6 ) - Air Required ( kg )",
        row: 225,
        excel_formula: "=IF(C146=\"\",\"\",C146*C206)",
        computed_snapshot: 0
    },
    {
        name: "co_air_required_total_total_kg",
        desc: "CO",
        uom: "kg of Air",
        section: "( 3 X 6 ) - Air Required ( kg )",
        row: 226,
        excel_formula: "=IF(C147=\"\",\"\",C147*C207)",
        computed_snapshot: 0
    },
    {
        name: "co2_air_required_total_total_kg",
        desc: "CO2",
        uom: "kg of Air",
        section: "( 3 X 6 ) - Air Required ( kg )",
        row: 227,
        excel_formula: "=IF(C148=\"\",\"\",C148*C208)",
        computed_snapshot: 0
    },
    {
        name: "h2s_air_required_total_total_kg",
        desc: "H2S",
        uom: "kg of Air",
        section: "( 3 X 6 ) - Air Required ( kg )",
        row: 228,
        excel_formula: "=IF(C149=\"\",\"\",C149*C209)",
        computed_snapshot: 0.00012096531030934796
    },
    {
        name: "total_air_required_total",
        desc: "Total",
        uom: "kg of Air",
        section: "( 3 X 6 ) - Air Required ( kg )",
        row: 229,
        excel_formula: "=IF(C213=\"\",\"\",SUM(C213:C228))",
        computed_snapshot: 256.18631724201674
    },
    {
        name: "total_per_kg_of_fuel",
        desc: "Total per kg of Fuel",
        uom: "kg of Air/kg Fuel",
        section: "( 3 X 6 ) - Air Required ( kg )",
        row: 230,
        excel_formula: "=IF(C229=\"\",\"\",C229/C150)",
        computed_snapshot: 17.40265125591057
    },
    {
        name: "c1_co2_formed_total",
        desc: "C1",
        uom: "kg of CO2/kg",
        section: "CO2 Formed ( kg of CO2 / kg )",
        row: 234,
        excel_formula: "=2.74",
        computed_snapshot: 2.74
    },
    {
        name: "c2_co2_formed_total",
        desc: "C2",
        uom: "kg of CO2/kg",
        section: "CO2 Formed ( kg of CO2 / kg )",
        row: 235,
        excel_formula: "=2.93",
        computed_snapshot: 2.93
    },
    {
        name: "c2_unsat_co2_formed_kg",
        desc: "C2=",
        uom: "kg of CO2/kg",
        section: "CO2 Formed ( kg of CO2 / kg )",
        row: 236,
        excel_formula: "=3.14",
        computed_snapshot: 3.14
    },
    {
        name: "c3_co2_formed_total",
        desc: "C3",
        uom: "kg of CO2/kg",
        section: "CO2 Formed ( kg of CO2 / kg )",
        row: 237,
        excel_formula: "=2.99",
        computed_snapshot: 2.99
    },
    {
        name: "c3_unsat_co2_formed_kg",
        desc: "C3=",
        uom: "kg of CO2/kg",
        section: "CO2 Formed ( kg of CO2 / kg )",
        row: 238,
        excel_formula: "=3.14",
        computed_snapshot: 3.14
    },
    {
        name: "i_c4_co2_formed_total",
        desc: "i-C4",
        uom: "kg of CO2/kg",
        section: "CO2 Formed ( kg of CO2 / kg )",
        row: 239,
        excel_formula: "=3.03",
        computed_snapshot: 3.03
    },
    {
        name: "n_c4_co2_formed_total",
        desc: "n-C4",
        uom: "kg of CO2/kg",
        section: "CO2 Formed ( kg of CO2 / kg )",
        row: 240,
        excel_formula: "=3.03",
        computed_snapshot: 3.03
    },
    {
        name: "c4_co2_formed_total",
        desc: "C4=",
        uom: "kg of CO2/kg",
        section: "CO2 Formed ( kg of CO2 / kg )",
        row: 241,
        excel_formula: "=3.14",
        computed_snapshot: 3.14
    },
    {
        name: "c5_co2_formed_total",
        desc: "C5",
        uom: "kg of CO2/kg",
        section: "CO2 Formed ( kg of CO2 / kg )",
        row: 242,
        excel_formula: "=3.05",
        computed_snapshot: 3.05
    },
    {
        name: "c6_co2_formed_total",
        desc: "C6+",
        uom: "kg of CO2/kg",
        section: "CO2 Formed ( kg of CO2 / kg )",
        row: 243,
        excel_formula: "=3.06",
        computed_snapshot: 3.06
    },
    {
        name: "n2_co2_formed_total",
        desc: "N2",
        uom: "kg of CO2/kg",
        section: "CO2 Formed ( kg of CO2 / kg )",
        row: 244,
        excel_formula: "=0",
        computed_snapshot: 0
    },
    {
        name: "h2_co2_formed_total",
        desc: "H2",
        uom: "kg of CO2/kg",
        section: "CO2 Formed ( kg of CO2 / kg )",
        row: 245,
        excel_formula: "=0",
        computed_snapshot: 0
    },
    {
        name: "v_02_argon_co2_formed_total",
        desc: "02/Argon",
        uom: "kg of CO2/kg",
        section: "CO2 Formed ( kg of CO2 / kg )",
        row: 246,
        excel_formula: "=0",
        computed_snapshot: 0
    },
    {
        name: "co_co2_formed_total",
        desc: "CO",
        uom: "kg of CO2/kg",
        section: "CO2 Formed ( kg of CO2 / kg )",
        row: 247,
        excel_formula: "=1.57",
        computed_snapshot: 1.57
    },
    {
        name: "co2_co2_formed_total",
        desc: "CO2",
        uom: "kg of CO2/kg",
        section: "CO2 Formed ( kg of CO2 / kg )",
        row: 248,
        excel_formula: "=1",
        computed_snapshot: 1
    },
    {
        name: "h2s_co2_formed_total",
        desc: "H2S",
        uom: "kg of CO2/kg",
        section: "CO2 Formed ( kg of CO2 / kg )",
        row: 249,
        excel_formula: "=1.88",
        computed_snapshot: 1.88
    },
    {
        name: "c1_co2_formed_total_co2_total_kg",
        desc: "C1",
        uom: "kg of CO2",
        section: "( 3 X 8 ) - CO2 Formed ( kg )",
        row: 253,
        excel_formula: "=IF(C134=\"\",\"\",C134*C234)",
        computed_snapshot: 14.713882941286514
    },
    {
        name: "c2_co2_formed_total_co2_total_kg",
        desc: "C2",
        uom: "kg of CO2",
        section: "( 3 X 8 ) - CO2 Formed ( kg )",
        row: 254,
        excel_formula: "=IF(C135=\"\",\"\",C135*C235)",
        computed_snapshot: 7.753362888841799
    },
    {
        name: "c2_unsat_co2_formed_total",
        desc: "C2=",
        uom: "kg of CO2",
        section: "( 3 X 8 ) - CO2 Formed ( kg )",
        row: 255,
        excel_formula: "=IF(C136=\"\",\"\",C136*C236)",
        computed_snapshot: 0
    },
    {
        name: "c3_co2_formed_total_co2_total_kg",
        desc: "C3",
        uom: "kg of CO2",
        section: "( 3 X 8 ) - CO2 Formed ( kg )",
        row: 256,
        excel_formula: "=IF(C137=\"\",\"\",C137*C237)",
        computed_snapshot: 7.83782742466516
    },
    {
        name: "c3_unsat_co2_formed_total",
        desc: "C3=",
        uom: "kg of CO2",
        section: "( 3 X 8 ) - CO2 Formed ( kg )",
        row: 257,
        excel_formula: "=IF(C138=\"\",\"\",C138*C238)",
        computed_snapshot: 0
    },
    {
        name: "i_c4_co2_formed_total_co2_total_kg",
        desc: "i-C4",
        uom: "kg of CO2",
        section: "( 3 X 8 ) - CO2 Formed ( kg )",
        row: 258,
        excel_formula: "=IF(C139=\"\",\"\",C139*C239)",
        computed_snapshot: 4.295718982068663
    },
    {
        name: "n_c4_co2_formed_total_co2_total_kg",
        desc: "n-C4",
        uom: "kg of CO2",
        section: "( 3 X 8 ) - CO2 Formed ( kg )",
        row: 259,
        excel_formula: "=IF(C140=\"\",\"\",C140*C240)",
        computed_snapshot: 4.010074768060131
    },
    {
        name: "c4_co2_formed_total_co2_total_kg",
        desc: "C4=",
        uom: "kg of CO2",
        section: "( 3 X 8 ) - CO2 Formed ( kg )",
        row: 260,
        excel_formula: "=IF(C141=\"\",\"\",C141*C241)",
        computed_snapshot: 0
    },
    {
        name: "c5_co2_formed_total_co2_total_kg",
        desc: "C5",
        uom: "kg of CO2",
        section: "( 3 X 8 ) - CO2 Formed ( kg )",
        row: 261,
        excel_formula: "=IF(C142=\"\",\"\",C142*C242)",
        computed_snapshot: 1.0807046340626811
    },
    {
        name: "c6_co2_formed_total_co2_total_kg",
        desc: "C6+",
        uom: "kg of CO2",
        section: "( 3 X 8 ) - CO2 Formed ( kg )",
        row: 262,
        excel_formula: "=IF(C143=\"\",\"\",C143*C243)",
        computed_snapshot: 0
    },
    {
        name: "n2_co2_formed_total_co2_total_kg",
        desc: "N2",
        uom: "kg of CO2",
        section: "( 3 X 8 ) - CO2 Formed ( kg )",
        row: 263,
        excel_formula: "=IF(C144=\"\",\"\",C144*C244)",
        computed_snapshot: 0
    },
    {
        name: "h2_co2_formed_total_co2_total_kg",
        desc: "H2",
        uom: "kg of CO2",
        section: "( 3 X 8 ) - CO2 Formed ( kg )",
        row: 264,
        excel_formula: "=IF(C145=\"\",\"\",C145*C245)",
        computed_snapshot: 0
    },
    {
        name: "v_02_argon_co2_formed_total_co2_total_kg",
        desc: "02/Argon",
        uom: "kg of CO2",
        section: "( 3 X 8 ) - CO2 Formed ( kg )",
        row: 265,
        excel_formula: "=IF(C146=\"\",\"\",C146*C246)",
        computed_snapshot: 0
    },
    {
        name: "co_co2_formed_total_co2_total_kg",
        desc: "CO",
        uom: "kg of CO2",
        section: "( 3 X 8 ) - CO2 Formed ( kg )",
        row: 266,
        excel_formula: "=IF(C147=\"\",\"\",C147*C247)",
        computed_snapshot: 0
    },
    {
        name: "co2_co2_formed_total_co2_total_kg",
        desc: "CO2",
        uom: "kg of CO2",
        section: "( 3 X 8 ) - CO2 Formed ( kg )",
        row: 267,
        excel_formula: "=IF(C148=\"\",\"\",C148*C248)",
        computed_snapshot: 0.05139134916219012
    },
    {
        name: "h2s_co2_formed_total_co2_total_kg",
        desc: "H2S",
        uom: "kg of CO2",
        section: "( 3 X 8 ) - CO2 Formed ( kg )",
        row: 268,
        excel_formula: "=IF(C149=\"\",\"\",C149*C249)",
        computed_snapshot: 3.740374726670628e-05
    },
    {
        name: "total_co2_formed_total",
        desc: "Total",
        uom: "kg of CO2",
        section: "( 3 X 8 ) - CO2 Formed ( kg )",
        row: 269,
        excel_formula: "=IF(C253=\"\",\"\",SUM(C253:C268))",
        computed_snapshot: 39.7430003918944
    },
    {
        name: "total_per_kg_of_fuel_co2_formed_total",
        desc: "Total per kg of Fuel",
        uom: "kg of CO2/kg Fuel",
        section: "( 3 X 8 ) - CO2 Formed ( kg )",
        row: 270,
        excel_formula: "=IF(C269=\"\",\"\",C269/C150)",
        computed_snapshot: 2.6997287877411336
    },
    {
        name: "c1_h2o_formed_total",
        desc: "C1",
        uom: "kg of H2O/kg",
        section: "H2O Formed ( kg of H2O / kg )",
        row: 274,
        excel_formula: "=2.25",
        computed_snapshot: 2.25
    },
    {
        name: "c2_h2o_formed_total",
        desc: "C2",
        uom: "kg of H2O/kg",
        section: "H2O Formed ( kg of H2O / kg )",
        row: 275,
        excel_formula: "=1.8",
        computed_snapshot: 1.8
    },
    {
        name: "c2_unsat_h2o_formed_total",
        desc: "C2=",
        uom: "kg of H2O/kg",
        section: "H2O Formed ( kg of H2O / kg )",
        row: 276,
        excel_formula: "=1.28",
        computed_snapshot: 1.28
    },
    {
        name: "c3_h2o_formed_total",
        desc: "C3",
        uom: "kg of H2O/kg",
        section: "H2O Formed ( kg of H2O / kg )",
        row: 277,
        excel_formula: "=1.63",
        computed_snapshot: 1.63
    },
    {
        name: "c3_unsat_h2o_formed_total",
        desc: "C3=",
        uom: "kg of H2O/kg",
        section: "H2O Formed ( kg of H2O / kg )",
        row: 278,
        excel_formula: "=1.28",
        computed_snapshot: 1.28
    },
    {
        name: "i_c4_h2o_formed_total",
        desc: "i-C4",
        uom: "kg of H2O/kg",
        section: "H2O Formed ( kg of H2O / kg )",
        row: 279,
        excel_formula: "=1.55",
        computed_snapshot: 1.55
    },
    {
        name: "n_c4_h2o_formed_total",
        desc: "n-C4",
        uom: "kg of H2O/kg",
        section: "H2O Formed ( kg of H2O / kg )",
        row: 280,
        excel_formula: "=1.55",
        computed_snapshot: 1.55
    },
    {
        name: "c4_h2o_formed_total",
        desc: "C4=",
        uom: "kg of H2O/kg",
        section: "H2O Formed ( kg of H2O / kg )",
        row: 281,
        excel_formula: "=1.28",
        computed_snapshot: 1.28
    },
    {
        name: "c5_h2o_formed_total",
        desc: "C5",
        uom: "kg of H2O/kg",
        section: "H2O Formed ( kg of H2O / kg )",
        row: 282,
        excel_formula: "=1.5",
        computed_snapshot: 1.5
    },
    {
        name: "c6_h2o_formed_total",
        desc: "C6+",
        uom: "kg of H2O/kg",
        section: "H2O Formed ( kg of H2O / kg )",
        row: 283,
        excel_formula: "=1.46",
        computed_snapshot: 1.46
    },
    {
        name: "n2_h2o_formed_total",
        desc: "N2",
        uom: "kg of H2O/kg",
        section: "H2O Formed ( kg of H2O / kg )",
        row: 284,
        excel_formula: "=0",
        computed_snapshot: 0
    },
    {
        name: "h2_h2o_formed_total",
        desc: "H2",
        uom: "kg of H2O/kg",
        section: "H2O Formed ( kg of H2O / kg )",
        row: 285,
        excel_formula: "=8.94",
        computed_snapshot: 8.94
    },
    {
        name: "v_02_argon_h2o_formed_total",
        desc: "02/Argon",
        uom: "kg of H2O/kg",
        section: "H2O Formed ( kg of H2O / kg )",
        row: 286,
        excel_formula: "=0",
        computed_snapshot: 0
    },
    {
        name: "co_h2o_formed_total",
        desc: "CO",
        uom: "kg of H2O/kg",
        section: "H2O Formed ( kg of H2O / kg )",
        row: 287,
        excel_formula: "=0",
        computed_snapshot: 0
    },
    {
        name: "co2_h2o_formed_total",
        desc: "CO2",
        uom: "kg of H2O/kg",
        section: "H2O Formed ( kg of H2O / kg )",
        row: 288,
        excel_formula: "=0",
        computed_snapshot: 0
    },
    {
        name: "h2s_h2o_formed_total",
        desc: "H2S",
        uom: "kg of H2O/kg",
        section: "H2O Formed ( kg of H2O / kg )",
        row: 289,
        excel_formula: "=0.53",
        computed_snapshot: 0.53
    },
    {
        name: "c1_h2o_formed_total_h2o_total_kg",
        desc: "C1",
        uom: "kg of H2O",
        section: "( 3 X 10 ) - H2O Formed ( kg )",
        row: 293,
        excel_formula: "=IF(C134=\"\",\"\",C134*C274)",
        computed_snapshot: 12.082568108720675
    },
    {
        name: "c2_h2o_formed_total_h2o_total_kg",
        desc: "C2",
        uom: "kg of H2O",
        section: "( 3 X 10 ) - H2O Formed ( kg )",
        row: 294,
        excel_formula: "=IF(C135=\"\",\"\",C135*C275)",
        computed_snapshot: 4.7631580887082725
    },
    {
        name: "c2_unsat_h2o_formed_total_2",
        desc: "C2=",
        uom: "kg of H2O",
        section: "( 3 X 10 ) - H2O Formed ( kg )",
        row: 295,
        excel_formula: "=IF(C136=\"\",\"\",C136*C276)",
        computed_snapshot: 0
    },
    {
        name: "c3_h2o_formed_total_h2o_total_kg",
        desc: "C3",
        uom: "kg of H2O",
        section: "( 3 X 10 ) - H2O Formed ( kg )",
        row: 296,
        excel_formula: "=IF(C137=\"\",\"\",C137*C277)",
        computed_snapshot: 4.2727955525766586
    },
    {
        name: "c3_unsat_h2o_formed_total_2",
        desc: "C3=",
        uom: "kg of H2O",
        section: "( 3 X 10 ) - H2O Formed ( kg )",
        row: 297,
        excel_formula: "=IF(C138=\"\",\"\",C138*C278)",
        computed_snapshot: 0
    },
    {
        name: "i_c4_h2o_formed_total_h2o_total_kg",
        desc: "i-C4",
        uom: "kg of H2O",
        section: "( 3 X 10 ) - H2O Formed ( kg )",
        row: 298,
        excel_formula: "=IF(C139=\"\",\"\",C139*C279)",
        computed_snapshot: 2.197480007328854
    },
    {
        name: "n_c4_h2o_formed_total_h2o_total_kg",
        desc: "n-C4",
        uom: "kg of H2O",
        section: "( 3 X 10 ) - H2O Formed ( kg )",
        row: 299,
        excel_formula: "=IF(C140=\"\",\"\",C140*C280)",
        computed_snapshot: 2.0513583797007273
    },
    {
        name: "c4_h2o_formed_total_h2o_total_kg",
        desc: "C4=",
        uom: "kg of H2O",
        section: "( 3 X 10 ) - H2O Formed ( kg )",
        row: 300,
        excel_formula: "=IF(C141=\"\",\"\",C141*C281)",
        computed_snapshot: 0
    },
    {
        name: "c5_h2o_formed_total_h2o_total_kg",
        desc: "C5",
        uom: "kg of H2O",
        section: "( 3 X 10 ) - H2O Formed ( kg )",
        row: 301,
        excel_formula: "=IF(C142=\"\",\"\",C142*C282)",
        computed_snapshot: 0.5314940823259088
    },
    {
        name: "c6_h2o_formed_total_h2o_total_kg",
        desc: "C6+",
        uom: "kg of H2O",
        section: "( 3 X 10 ) - H2O Formed ( kg )",
        row: 302,
        excel_formula: "=IF(C143=\"\",\"\",C143*C283)",
        computed_snapshot: 0
    },
    {
        name: "n2_h2o_formed_total_h2o_total_kg",
        desc: "N2",
        uom: "kg of H2O",
        section: "( 3 X 10 ) - H2O Formed ( kg )",
        row: 303,
        excel_formula: "=IF(C144=\"\",\"\",C144*C284)",
        computed_snapshot: 0
    },
    {
        name: "h2_h2o_formed_total_h2o_total_kg",
        desc: "H2",
        uom: "kg of H2O",
        section: "( 3 X 10 ) - H2O Formed ( kg )",
        row: 304,
        excel_formula: "=IF(C145=\"\",\"\",C145*C285)",
        computed_snapshot: 8.373254355051477
    },
    {
        name: "v_02_argon_h2o_formed_total_h2o_total_kg",
        desc: "02/Argon",
        uom: "kg of H2O",
        section: "( 3 X 10 ) - H2O Formed ( kg )",
        row: 305,
        excel_formula: "=IF(C146=\"\",\"\",C146*C286)",
        computed_snapshot: 0
    },
    {
        name: "co_h2o_formed_total_h2o_total_kg",
        desc: "CO",
        uom: "kg of H2O",
        section: "( 3 X 10 ) - H2O Formed ( kg )",
        row: 306,
        excel_formula: "=IF(C147=\"\",\"\",C147*C287)",
        computed_snapshot: 0
    },
    {
        name: "co2_h2o_formed_total_h2o_total_kg",
        desc: "CO2",
        uom: "kg of H2O",
        section: "( 3 X 10 ) - H2O Formed ( kg )",
        row: 307,
        excel_formula: "=IF(C148=\"\",\"\",C148*C288)",
        computed_snapshot: 0
    },
    {
        name: "h2s_h2o_formed_total_h2o_total_kg",
        desc: "H2S",
        uom: "kg of H2O",
        section: "( 3 X 10 ) - H2O Formed ( kg )",
        row: 308,
        excel_formula: "=IF(C149=\"\",\"\",C149*C289)",
        computed_snapshot: 1.054467343157145e-05
    },
    {
        name: "total_h2o_formed_total",
        desc: "Total",
        uom: "kg of H2O",
        section: "( 3 X 10 ) - H2O Formed ( kg )",
        row: 309,
        excel_formula: "=IF(C293=\"\",\"\",SUM(C293:C308))",
        computed_snapshot: 34.272119119086
    },
    {
        name: "total_per_kg_of_fuel_h2o_formed_total",
        desc: "Total per kg of Fuel",
        uom: "kg of H2O/kg Fuel",
        section: "( 3 X 10 ) - H2O Formed ( kg )",
        row: 310,
        excel_formula: "=IF(C309=\"\",\"\",C309/C150)",
        computed_snapshot: 2.32809364392026
    },
    {
        name: "c1_n2_formed_total",
        desc: "C1",
        uom: "kg of N2/kg",
        section: "N2 Formed ( kg of N2 / kg )",
        row: 314,
        excel_formula: "=13.25",
        computed_snapshot: 13.25
    },
    {
        name: "c2_n2_formed_total",
        desc: "C2",
        uom: "kg of N2/kg",
        section: "N2 Formed ( kg of N2 / kg )",
        row: 315,
        excel_formula: "=12.37",
        computed_snapshot: 12.37
    },
    {
        name: "c2_unsat_n2_formed_total",
        desc: "C2=",
        uom: "kg of N2/kg",
        section: "N2 Formed ( kg of N2 / kg )",
        row: 316,
        excel_formula: "=11.36",
        computed_snapshot: 11.36
    },
    {
        name: "c3_n2_formed_total",
        desc: "C3",
        uom: "kg of N2/kg",
        section: "N2 Formed ( kg of N2 / kg )",
        row: 317,
        excel_formula: "=12.05",
        computed_snapshot: 12.05
    },
    {
        name: "c3_unsat_n2_formed_total",
        desc: "C3=",
        uom: "kg of N2/kg",
        section: "N2 Formed ( kg of N2 / kg )",
        row: 318,
        excel_formula: "=11.36",
        computed_snapshot: 11.36
    },
    {
        name: "i_c4_n2_formed_total",
        desc: "i-C4",
        uom: "kg of N2/kg",
        section: "N2 Formed ( kg of N2 / kg )",
        row: 319,
        excel_formula: "=11.88",
        computed_snapshot: 11.88
    },
    {
        name: "n_c4_n2_formed_total",
        desc: "n-C4",
        uom: "kg of N2/kg",
        section: "N2 Formed ( kg of N2 / kg )",
        row: 320,
        excel_formula: "=11.88",
        computed_snapshot: 11.88
    },
    {
        name: "c4_n2_formed_total",
        desc: "C4=",
        uom: "kg of N2/kg",
        section: "N2 Formed ( kg of N2 / kg )",
        row: 321,
        excel_formula: "=11.36",
        computed_snapshot: 11.36
    },
    {
        name: "c5_n2_formed_total",
        desc: "C5",
        uom: "kg of N2/kg",
        section: "N2 Formed ( kg of N2 / kg )",
        row: 322,
        excel_formula: "=11.78",
        computed_snapshot: 11.78
    },
    {
        name: "c6_n2_formed_total",
        desc: "C6+",
        uom: "kg of N2/kg",
        section: "N2 Formed ( kg of N2 / kg )",
        row: 323,
        excel_formula: "=11.71",
        computed_snapshot: 11.71
    },
    {
        name: "n2_n2_formed_total",
        desc: "N2",
        uom: "kg of N2/kg",
        section: "N2 Formed ( kg of N2 / kg )",
        row: 324,
        excel_formula: "=1",
        computed_snapshot: 1
    },
    {
        name: "h2_n2_formed_total",
        desc: "H2",
        uom: "kg of N2/kg",
        section: "N2 Formed ( kg of N2 / kg )",
        row: 325,
        excel_formula: "=26.36",
        computed_snapshot: 26.36
    },
    {
        name: "v_02_argon_n2_formed_total",
        desc: "02/Argon",
        uom: "kg of N2/kg",
        section: "N2 Formed ( kg of N2 / kg )",
        row: 326,
        excel_formula: "=-3.32",
        computed_snapshot: -3.32
    },
    {
        name: "co_n2_formed_total",
        desc: "CO",
        uom: "kg of N2/kg",
        section: "N2 Formed ( kg of N2 / kg )",
        row: 327,
        excel_formula: "=1.9",
        computed_snapshot: 1.9
    },
    {
        name: "co2_n2_formed_total",
        desc: "CO2",
        uom: "kg of N2/kg",
        section: "N2 Formed ( kg of N2 / kg )",
        row: 328,
        excel_formula: "=0",
        computed_snapshot: 0
    },
    {
        name: "h2s_n2_formed_total",
        desc: "H2S",
        uom: "kg of N2/kg",
        section: "N2 Formed ( kg of N2 / kg )",
        row: 329,
        excel_formula: "=4.68",
        computed_snapshot: 4.68
    },
    {
        name: "c1_n2_formed_total_n2_total_kg",
        desc: "C1",
        uom: "kg of N2",
        section: "( 3 X 12 ) - N2 Formed ( kg )",
        row: 333,
        excel_formula: "=IF(C134=\"\",\"\",C134*C314)",
        computed_snapshot: 71.15290108468842
    },
    {
        name: "c2_n2_formed_total_n2_total_kg",
        desc: "C2",
        uom: "kg of N2",
        section: "( 3 X 12 ) - N2 Formed ( kg )",
        row: 334,
        excel_formula: "=IF(C135=\"\",\"\",C135*C315)",
        computed_snapshot: 32.733480865178514
    },
    {
        name: "c2_unsat_n2_formed_total_2",
        desc: "C2=",
        uom: "kg of N2",
        section: "( 3 X 12 ) - N2 Formed ( kg )",
        row: 335,
        excel_formula: "=IF(C136=\"\",\"\",C136*C316)",
        computed_snapshot: 0
    },
    {
        name: "c3_n2_formed_total_n2_total_kg",
        desc: "C3",
        uom: "kg of N2",
        section: "( 3 X 12 ) - N2 Formed ( kg )",
        row: 336,
        excel_formula: "=IF(C137=\"\",\"\",C137*C317)",
        computed_snapshot: 31.587230925490026
    },
    {
        name: "c3_unsat_n2_formed_total_2",
        desc: "C3=",
        uom: "kg of N2",
        section: "( 3 X 12 ) - N2 Formed ( kg )",
        row: 337,
        excel_formula: "=IF(C138=\"\",\"\",C138*C318)",
        computed_snapshot: 0
    },
    {
        name: "i_c4_n2_formed_total_n2_total_kg",
        desc: "i-C4",
        uom: "kg of N2",
        section: "( 3 X 12 ) - N2 Formed ( kg )",
        row: 338,
        excel_formula: "=IF(C139=\"\",\"\",C139*C319)",
        computed_snapshot: 16.84262095939793
    },
    {
        name: "n_c4_n2_formed_total_n2_total_kg",
        desc: "n-C4",
        uom: "kg of N2",
        section: "( 3 X 12 ) - N2 Formed ( kg )",
        row: 339,
        excel_formula: "=IF(C140=\"\",\"\",C140*C320)",
        computed_snapshot: 15.722669387641705
    },
    {
        name: "c4_n2_formed_total_n2_total_kg",
        desc: "C4=",
        uom: "kg of N2",
        section: "( 3 X 12 ) - N2 Formed ( kg )",
        row: 340,
        excel_formula: "=IF(C141=\"\",\"\",C141*C321)",
        computed_snapshot: 0
    },
    {
        name: "c5_n2_formed_total_n2_total_kg",
        desc: "C5",
        uom: "kg of N2",
        section: "( 3 X 12 ) - N2 Formed ( kg )",
        row: 341,
        excel_formula: "=IF(C142=\"\",\"\",C142*C322)",
        computed_snapshot: 4.17400019319947
    },
    {
        name: "c6_n2_formed_total_n2_total_kg",
        desc: "C6+",
        uom: "kg of N2",
        section: "( 3 X 12 ) - N2 Formed ( kg )",
        row: 342,
        excel_formula: "=IF(C143=\"\",\"\",C143*C323)",
        computed_snapshot: 0
    },
    {
        name: "n2_n2_formed_total_n2_total_kg",
        desc: "N2",
        uom: "kg of N2",
        section: "( 3 X 12 ) - N2 Formed ( kg )",
        row: 343,
        excel_formula: "=IF(C144=\"\",\"\",C144*C324)",
        computed_snapshot: 0
    },
    {
        name: "h2_n2_formed_total_n2_total_kg",
        desc: "H2",
        uom: "kg of N2",
        section: "( 3 X 12 ) - N2 Formed ( kg )",
        row: 344,
        excel_formula: "=IF(C145=\"\",\"\",C145*C325)",
        computed_snapshot: 24.68892447417863
    },
    {
        name: "v_02_argon_n2_formed_total_n2_total_kg",
        desc: "02/Argon",
        uom: "kg of N2",
        section: "( 3 X 12 ) - N2 Formed ( kg )",
        row: 345,
        excel_formula: "=IF(C146=\"\",\"\",C146*C326)",
        computed_snapshot: 0
    },
    {
        name: "co_n2_formed_total_n2_total_kg",
        desc: "CO",
        uom: "kg of N2",
        section: "( 3 X 12 ) - N2 Formed ( kg )",
        row: 346,
        excel_formula: "=IF(C147=\"\",\"\",C147*C327)",
        computed_snapshot: 0
    },
    {
        name: "co2_n2_formed_total_n2_total_kg",
        desc: "CO2",
        uom: "kg of N2",
        section: "( 3 X 12 ) - N2 Formed ( kg )",
        row: 347,
        excel_formula: "=IF(C148=\"\",\"\",C148*C328)",
        computed_snapshot: 0
    },
    {
        name: "h2s_n2_formed_total_n2_total_kg",
        desc: "H2S",
        uom: "kg of N2",
        section: "( 3 X 12 ) - N2 Formed ( kg )",
        row: 348,
        excel_formula: "=IF(C149=\"\",\"\",C149*C329)",
        computed_snapshot: 9.311145596180073e-05
    },
    {
        name: "total_n2_formed_total",
        desc: "Total",
        uom: "kg of N2",
        section: "( 3 X 12 ) - N2 Formed ( kg )",
        row: 349,
        excel_formula: "=IF(C333=\"\",\"\",SUM(C333:C348))",
        computed_snapshot: 196.90192100123065
    },
    {
        name: "total_per_kg_of_fuel_n2_formed_total",
        desc: "Total per kg of Fuel",
        uom: "kg of N2/kg Fuel",
        section: "( 3 X 12 ) - N2 Formed ( kg )",
        row: 350,
        excel_formula: "=IF(C349=\"\",\"\",C349/C150)",
        computed_snapshot: 13.375481952715607
    },
    {
        name: "moisture_in_air",
        desc: "Moisture in Air",
        uom: "kg of Moisture/ kg of Air",
        section: "Correction for RH",
        row: 353,
        excel_formula: "=IF(C43=\"\",\"\",C43*C88*18.015/(1013.25*100*28.85))",
        computed_snapshot: 0.004880080654747985
    },
    {
        name: "wet_air_required",
        desc: "Wet Air Required",
        uom: "kg of Wet Air / kg of Fuel",
        section: "Wet Air Required",
        row: 356,
        excel_formula: "=IF(C230=\"\",\"\",C230/(1-C353))",
        computed_snapshot: 17.487994077498517
    },
    {
        name: "moisture",
        desc: "Moisture",
        uom: "kg of Moisture / kg of Fuel",
        section: "Moisture",
        row: 359,
        excel_formula: "=IF(C356=\"\",\"\",(C356-C230))",
        computed_snapshot: 0.08534282158794682
    },
    {
        name: "total_h2o_formed",
        desc: "Total H2O Formed",
        uom: "kg of H2O / kg of Fuel",
        section: "Total H2O Formed",
        row: 362,
        excel_formula: "=IF(C310=\"\",\"\",(C310+C359))",
        computed_snapshot: 2.413436465508207
    },
    {
        name: "excess_air_wet_ea_wet",
        desc: "Excess Air (Wet) Ea (wet)",
        uom: "%",
        section: "Correction for Excess Air",
        row: 365,
        excel_formula: "=IF(C6=\"\",\"\",(28.85*C6)*(C350/28.013+C270/44.01+C362/18.015)/(20.95-C6*((1.6028*C359/C230)+1)))",
        computed_snapshot: 25.5864389
    },
    {
        name: "excess_air_wet_m_ea_wet",
        desc: "Excess Air (Wet) m ea (wet)",
        uom: "kg of Excess Air / kg of Fuel",
        section: "Correction for Excess Air",
        row: 366,
        excel_formula: "=IF(C365=\"\",\"\",C365*100/C230)",
        computed_snapshot: 4.45176635
    },
    {
        name: "excess_air_dry_ea_dry",
        desc: "Excess Air (Dry) Ea (dry)",
        uom: "%",
        section: "Correction for Excess Air",
        row: 369,
        excel_formula: "=IF(C37=\"\",\"\",(28.85*C37)*(C350/28.013+C270/44.01)/(20.95-C37))",
        computed_snapshot: 31.11948499
    },
    {
        name: "excess_air_dry_m_ea_dry",
        desc: "Excess Air (Dry) m ea (dry)",
        uom: "kg of Excess Air / kg of Fuel",
        section: "Correction for Excess Air",
        row: 370,
        excel_formula: "=IF(C369=\"\",\"\",C369*100/C230)",
        computed_snapshot: 5.414187255
    },
    {
        name: "total_h2o_formed_wet_m_h2o",
        desc: "Total H2O Formed ( Wet ) m H2O",
        uom: "kg of H2O / kg of Fuel",
        section: "Correction for Excess Air",
        row: 373,
        excel_formula: "=IF(C366=\"\",\"\",(C366*C359/100)+C362)",
        computed_snapshot: 2.4352726544101335
    },
    {
        name: "total_h2o_formed_dry_m_h2o",
        desc: "Total H2O Formed ( Dry ) m H2O",
        uom: "kg of H2O / kg of Fuel",
        section: "Correction for Excess Air",
        row: 374,
        excel_formula: "=IF(C370=\"\",\"\",(C370*C359/100)+C362)",
        computed_snapshot: 2.439994712062943
    },
    {
        name: "h2o_enthalpy_stack_temp",
        desc: "H2O enthalpy @ stack Temp.",
        uom: "kcal / kg H2O",
        section: "Stack Loss",
        row: 377,
        excel_formula: "=IF(C89=\"\",\"\",((-1.93001+0.447642*C89-0.021898/1000*C89^2+0.030496/1000000*C89^3-0.056618/10000000000*C89^4+0.027722/100000000000000*C89^5)-(-1.93001+0.447642*519.67-0.021898/1000*519.67^2+0.030496/1000000*519.67^3-0.056618/10000000000*519.67^4+0.027722/100000000000000*519.67^5))*5/9)",
        computed_snapshot: 102.88896865271408
    },
    {
        name: "co2_enthalpy_stack_temp",
        desc: "CO2 enthalpy @ stack Temp.",
        uom: "kcal / kg CO2",
        section: "Stack Loss",
        row: 378,
        excel_formula: "=IF(C89=\"\",\"\",((0.09688+0.158843*C89-0.033712/1000*C89^2+0.148105/1000000*C89^3-0.966203/10000000000*C89^4+2.073832/100000000000000*C89^5)-(0.09688+0.158843*519.67-0.033712/1000*519.67^2+0.148105/1000000*519.67^3-0.966203/10000000000*519.67^4+2.073832/100000000000000*519.67^5))*5/9)",
        computed_snapshot: 50.44006371857576
    },
    {
        name: "n2_enthalpy_stack_temp",
        desc: "N2 enthalpy @ stack Temp.",
        uom: "kcal / kg N2",
        section: "Stack Loss",
        row: 379,
        excel_formula: "=IF(C89=\"\",\"\",((-0.65665+0.254098*C89-0.016624/1000*C89^2+0.015302/1000000*C89^3-0.030995/10000000000*C89^4+0.015167/100000000000000*C89^5)-(-0.65665+0.254098*519.67-0.016624/1000*519.67^2+0.015302/1000000*519.67^3-0.030995/10000000000*519.67^4+0.015167/100000000000000*519.67^5))*5/9)",
        computed_snapshot: 56.34831890435834
    },
    {
        name: "o2_enthalpy_stack_temp",
        desc: "O2 enthalpy @ stack Temp.",
        uom: "kcal / kg O2",
        section: "Stack Loss",
        row: 380,
        excel_formula: "=IF(C89=\"\",\"\",((-0.34466+0.221724*C89-0.020517/1000*C89^2+0.030639/1000000*C89^3-0.108606/10000000000*C89^4+0.130606/100000000000000*C89^5)-(-0.34466+0.221724*519.67-0.020517/1000*519.67^2+0.030639/1000000*519.67^3-0.108606/10000000000*519.67^4+0.130606/100000000000000*519.67^5))*5/9)",
        computed_snapshot: 50.90069471817905
    },
    {
        name: "excess_air_enthalpy_stack_temp",
        desc: "Excess air enthalpy @ stack Temp.",
        uom: "kcal / kg Excess Air",
        section: "Stack Loss",
        row: 381,
        excel_formula: "=IF(C89=\"\",\"\",0.21*C380+0.79*C379)",
        computed_snapshot: 55.20431782526069
    },
    {
        name: "stack_massic_heat_loss_wet_hs",
        desc: "Stack Massic Heat Loss (Wet) hs",
        uom: "kcal / kg of fuel",
        section: "Stack Loss",
        row: 382,
        excel_formula: "=IF(C89=\"\",\"\",(C377*C373)+(C378*C270)+(C379*C350)+(C381*C365))",
        computed_snapshot: 1386.232406446038
    },
    {
        name: "stack_massic_heat_loss_dry_hs",
        desc: "Stack Massic Heat Loss (Dry) hs",
        uom: "kcal / kg of fuel",
        section: "Stack Loss",
        row: 383,
        excel_formula: "=IF(C89=\"\",\"\",(C377*C374)+(C378*C270)+(C379*C350)+(C381*C369))",
        computed_snapshot: 1439.874310366739
    },
    {
        name: "h2o_enthalpy_stack_temp_bwt",
        desc: "H2O enthalpy @ stack Temp.",
        uom: "kcal / kg H2O",
        section: "BWT Loss",
        row: 386,
        excel_formula: "=IF(C90=\"\",\"\",((-1.93001+0.447642*C90-0.021898/1000*C90^2+0.030496/1000000*C90^3-0.056618/10000000000*C90^4+0.027722/100000000000000*C90^5)-(-1.93001+0.447642*519.67-0.021898/1000*519.67^2+0.030496/1000000*519.67^3-0.056618/10000000000*519.67^4+0.027722/100000000000000*519.67^5))*5/9)",
        computed_snapshot: 319.4528036331904
    },
    {
        name: "co2_enthalpy_stack_temp_bwt",
        desc: "CO2 enthalpy @ stack Temp.",
        uom: "kcal / kg CO2",
        section: "BWT Loss",
        row: 387,
        excel_formula: "=IF(C90=\"\",\"\",((0.09688+0.158843*C90-0.033712/1000*C90^2+0.148105/1000000*C90^3-0.966203/10000000000*C90^4+2.073832/100000000000000*C90^5)-(0.09688+0.158843*519.67-0.033712/1000*519.67^2+0.148105/1000000*519.67^3-0.966203/10000000000*519.67^4+2.073832/100000000000000*519.67^5))*5/9)",
        computed_snapshot: 166.96308834561552
    },
    {
        name: "n2_enthalpy_stack_temp_bwt",
        desc: "N2 enthalpy @ stack Temp.",
        uom: "kcal / kg N2",
        section: "BWT Loss",
        row: 388,
        excel_formula: "=IF(C90=\"\",\"\",((-0.65665+0.254098*C90-0.016624/1000*C90^2+0.015302/1000000*C90^3-0.030995/10000000000*C90^4+0.015167/100000000000000*C90^5)-(-0.65665+0.254098*519.67-0.016624/1000*519.67^2+0.015302/1000000*519.67^3-0.030995/10000000000*519.67^4+0.015167/100000000000000*519.67^5))*5/9)",
        computed_snapshot: 170.34043453364504
    },
    {
        name: "o2_enthalpy_stack_temp_bwt",
        desc: "O2 enthalpy @ stack Temp.",
        uom: "kcal / kg O2",
        section: "BWT Loss",
        row: 389,
        excel_formula: "=IF(C90=\"\",\"\",((-0.34466+0.221724*C90-0.020517/1000*C90^2+0.030639/1000000*C90^3-0.108606/10000000000*C90^4+0.130606/100000000000000*C90^5)-(-0.34466+0.221724*519.67-0.020517/1000*519.67^2+0.030639/1000000*519.67^3-0.108606/10000000000*519.67^4+0.130606/100000000000000*519.67^5))*5/9)",
        computed_snapshot: 157.4701198512647
    },
    {
        name: "excess_air_enthalpy_stack_temp_bwt",
        desc: "Excess air enthalpy @ stack Temp.",
        uom: "kcal / kg Excess Air",
        section: "BWT Loss",
        row: 390,
        excel_formula: "=IF(C90=\"\",\"\",0.21*C389+0.79*C388)",
        computed_snapshot: 167.63766845034516
    },
    {
        name: "bw_massic_heat_loss_wet_hbw",
        desc: "BW Massic Heat Loss (Wet) hbw",
        uom: "kcal / kg of fuel",
        section: "BWT Loss",
        row: 391,
        excel_formula: "=IF(C90=\"\",\"\",(C386*C373)+(C387*C270)+(C388*C350)+(C390*C365))",
        computed_snapshot: 4253.538527367456
    },
    {
        name: "bw_massic_heat_loss_dry_hbw",
        desc: "BW Massic Heat Loss (Dry) hbw",
        uom: "kcal / kg of fuel",
        section: "BWT Loss",
        row: 392,
        excel_formula: "=IF(C90=\"\",\"\",(C386*C374)+(C387*C270)+(C388*C350)+(C390*C369))",
        computed_snapshot: 4416.46476215771
    },
    {
        name: "specific_heat_capacity_of_oxygen_cp_oxygen",
        desc: "Specific Heat Capacity of Oxygen Cp oxygen",
        uom: "kcal / kg.K",
        section: "Air Sensible massic heat correction",
        row: 395,
        excel_formula: "=IF(C92=\"\",\"\",0.0286895*(C92/100)-0.00121326*(C92/100)^2+0.0000186119*(C92/100)^3+0.518105*(100/C92))",
        computed_snapshot: 0.2184417940713817
    },
    {
        name: "specific_heat_capacity_of_nitrogen_cp_nitrogen",
        desc: "Specific Heat Capacity of Nitrogen Cp nitrogen",
        uom: "kcal / kg.K",
        section: "Air Sensible massic heat correction",
        row: 396,
        excel_formula: "=IF(C92=\"\",\"\",0.0288541*(C92/100)-0.00118902*(C92/100)^2+0.0000185046*(C92/100)^3+0.663371*(100/C92))",
        computed_snapshot: 0.2470747458937616
    },
    {
        name: "specific_heat_capacity_of_the_air_cp_air",
        desc: "Specific Heat Capacity of the Air Cp air",
        uom: "kcal / kg.K",
        section: "Air Sensible massic heat correction",
        row: 397,
        excel_formula: "=IF(C92=\"\",\"\",C395*0.21+C396*0.79)",
        computed_snapshot: 0.24106182601106182
    },
    {
        name: "air_sensible_massic_heat_correction_wet_ha_wet",
        desc: "Air Sensible Massic Heat Correction (Wet) \u0394ha (wet)",
        uom: "kcal / kg fuel",
        section: "Air Sensible massic heat correction",
        row: 398,
        excel_formula: "=IF(C91=\"\",\"\",C397*(C5-15.6)*(C356+C365))",
        computed_snapshot: 49.717241959248035
    },
    {
        name: "air_sensible_massic_heat_correction_dry_ha_dry",
        desc: "Air Sensible Massic Heat Correction (Dry) \u0394ha (dry)",
        uom: "kcal / kg of fuel",
        section: "Air Sensible massic heat correction",
        row: 399,
        excel_formula: "=IF(C91=\"\",\"\",C397*(C5-15.6)*(C356+C369))",
        computed_snapshot: 51.89914777843651
    },
    {
        name: "specific_heat_capacity_of_the_fuel_cpf",
        desc: "Specific Heat Capacity of the Fuel Cpf",
        uom: "kcal / kg.K",
        section: "Air Sensible massic heat correction",
        row: 401,
        excel_formula: "=IF(C499=\"\",\"\",C499)",
        computed_snapshot: 1.8373577004818964
    },
    {
        name: "fuel_sensible_massic_heat_correction_hf",
        desc: "Fuel Sensible Massic Heat Correction \u0394hf",
        uom: "kcal / kg of fuel",
        section: "Air Sensible massic heat correction",
        row: 402,
        excel_formula: "=IF(C401=\"\",\"\",C401*(C4-15.6))",
        computed_snapshot: 26.28179955720196
    },
    {
        name: "assumed_radiation_massic_heat_loss_hr",
        desc: "Assumed Radiation Massic Heat Loss hr",
        uom: "kcal / kg of fuel",
        section: "Air Sensible massic heat correction",
        row: 404,
        excel_formula: "=IF(C45=\"\",\"\",C45*C190/100)",
        computed_snapshot: 249.62113092482323
    },
    {
        name: "higher_massic_heat_value_wet_hh",
        desc: "Higher Massic Heat Value (Wet) hH",
        uom: "kcal / kg of fuel",
        section: "Air Sensible massic heat correction",
        row: 406,
        excel_formula: "=IF(C190=\"\",\"\",C190+(C373*588.73125))",
        computed_snapshot: 13914.777660162858
    },
    {
        name: "higher_massic_heat_value_dry_hh",
        desc: "Higher Massic Heat Value (Dry) hH",
        uom: "kcal / kg of fuel",
        section: "Air Sensible massic heat correction",
        row: 407,
        excel_formula: "=IF(C190=\"\",\"\",C190+(C374*588.73125))",
        computed_snapshot: 13917.557683067367
    },
    {
        name: "net_thermal_efficiency_wet_e",
        desc: "Net Thermal Efficiency Wet E",
        uom: "%",
        section: "Air Sensible massic heat correction",
        row: 409,
        excel_formula: "=IF(C190=\"\",\"\",((C190+C398+C402)-(C404+C382))/(C190+C398+C402)*100)",
        computed_snapshot: 86.97263442103639
    },
    {
        name: "gross_thermal_efficiency_eg",
        desc: "Gross Thermal Efficiency Eg",
        uom: "%",
        section: "Air Sensible massic heat correction",
        row: 410,
        excel_formula: "=IF(C190=\"\",\"\",((C190+C398+C402)-(C404+C382))/(C406+C398+C402)*100)",
        computed_snapshot: 78.0600125586729
    },
    {
        name: "fuel_thermal_efficiency_ef",
        desc: "Fuel Thermal Efficiency Ef",
        uom: "%",
        section: "Air Sensible massic heat correction",
        row: 411,
        excel_formula: "=IF(C190=\"\",\"\",((C190+C398+C402)-(C404+C382))/C190*100)",
        computed_snapshot: 87.50222394974901
    },
    {
        name: "net_thermal_efficiency_dry_e",
        desc: "Net Thermal Efficiency Dry E",
        uom: "%",
        section: "Air Sensible massic heat correction",
        row: 413,
        excel_formula: "=IF(C194=\"\",\"\",((C190+C399+C402)-(C404+C382))/(C190+C399+C402)*100)",
        computed_snapshot: 86.97489765435608
    },
    {
        name: "gross_thermal_efficiency_eg_row_414",
        desc: "Gross Thermal Efficiency Eg",
        uom: "%",
        section: "Air Sensible massic heat correction",
        row: 414,
        excel_formula: "=IF(C194=\"\",\"\",((C190+C399+C402)-(C404+C382))/(C407+C399+C402)*100)",
        computed_snapshot: 78.04792762046172
    },
    {
        name: "fuel_thermal_efficiency_ef_row_415",
        desc: "Fuel Thermal Efficiency Ef",
        uom: "%",
        section: "Air Sensible massic heat correction",
        row: 415,
        excel_formula: "=IF(C194=\"\",\"\",((C190+C399+C402)-(C404+C382))/C190*100)",
        computed_snapshot: 87.51970568946476
    },
    {
        name: "gap_between_dry_wet",
        desc: "Gap between ( Dry - Wet )",
        uom: "%",
        section: "Air Sensible massic heat correction",
        row: 417,
        excel_formula: "=C413-C409",
        computed_snapshot: 0.002263233319695246
    },
    {
        name: "fuel_gas_flow",
        desc: "Fuel Gas Flow",
        uom: "kg/hr",
        section: "Air Sensible massic heat correction",
        row: 419,
        excel_formula: "=C3*C464/22.414",
        computed_snapshot: 580.1537858544909
    },
    {
        name: "heater_librated_heat_wet",
        desc: "Heater Librated Heat wet",
        uom: "Gcal/hr",
        section: "Air Sensible massic heat correction",
        row: 420,
        excel_formula: "=C419*C190/1000000",
        computed_snapshot: 7.240932206765787
    },
    {
        name: "absorbed_duty_wet",
        desc: "Absorbed Duty Wet",
        uom: "Gcal/hr",
        section: "Air Sensible massic heat correction",
        row: 421,
        excel_formula: "=C420*C409/100",
        computed_snapshot: 6.297629496865491
    },
    {
        name: "absorbed_duty_dry_row_422",
        desc: "Absorbed Duty Dry",
        uom: "Gcal/hr",
        section: "Air Sensible massic heat correction",
        row: 422,
        excel_formula: "=C420*C413/100",
        computed_snapshot: 6.297793376055851
    },
    {
        name: "radiant_duty_wet",
        desc: "Radiant Duty wet",
        uom: "Gcal/hr",
        section: "Air Sensible massic heat correction",
        row: 423,
        excel_formula: "=C421-C425",
        computed_snapshot: 4.6341509956091755
    },
    {
        name: "radiant_duty_dry_row_424",
        desc: "Radiant Duty Dry",
        uom: "Gcal/hr",
        section: "Air Sensible massic heat correction",
        row: 424,
        excel_formula: "=C422-C426",
        computed_snapshot: 4.57091315651099
    },
    {
        name: "convection_duty_wet",
        desc: "Convection Duty wet",
        uom: "Gcal/hr",
        section: "Air Sensible massic heat correction",
        row: 425,
        excel_formula: "=C419*(C391-C382)/1000000",
        computed_snapshot: 1.6634785012563151
    },
    {
        name: "convection_duty_dry_row_426",
        desc: "Convection Duty Dry",
        uom: "Gcal/hr",
        section: "Air Sensible massic heat correction",
        row: 426,
        excel_formula: "=C419*(C392-C383)/1000000",
        computed_snapshot: 1.726880219544861
    },
    {
        name: "fuel_gas_temp",
        desc: "Fuel Gas Temp.",
        uom: "\u00b0C",
        section: "Air Sensible massic heat correction",
        row: 428,
        excel_formula: "=C4",
        computed_snapshot: 132.84264437357584
    },
    {
        name: "temperature_in_rankine",
        desc: "Temperature",
        uom: "\u00b0R",
        section: "Air Sensible massic heat correction",
        row: 429,
        excel_formula: "=IF(C4=\"\",\"\",C4*9/5+491.67)",
        computed_snapshot: 730.49336
    },
    {
        name: "c1_mole_fraction",
        desc: "C1 Mole Fraction",
        uom: null,
        section: "Fuel Gas",
        row: 431,
        excel_formula: "=C95/$C$111",
        computed_snapshot: 0.33472731225721636
    },
    {
        name: "c2_mole_fraction",
        desc: "C2 Mole Fraction",
        uom: null,
        section: "Fuel Gas",
        row: 432,
        excel_formula: "=C96/$C$111",
        computed_snapshot: 0.08800129491756775
    },
    {
        name: "c2_mole_fraction_composition",
        desc: "C2= Mole Fraction",
        uom: null,
        section: "Fuel Gas",
        row: 433,
        excel_formula: "=C97/$C$111",
        computed_snapshot: 0
    },
    {
        name: "c3_mole_fraction",
        desc: "C3 Mole Fraction",
        uom: null,
        section: "Fuel Gas",
        row: 434,
        excel_formula: "=C98/$C$111",
        computed_snapshot: 0.05944501813662962
    },
    {
        name: "c3_mole_fraction_composition",
        desc: "C3= Mole Fraction",
        uom: null,
        section: "Fuel Gas",
        row: 435,
        excel_formula: "=C99/$C$111",
        computed_snapshot: 0
    },
    {
        name: "i_c4_mole_fraction",
        desc: "i-C4 Mole Fraction",
        uom: null,
        section: "Fuel Gas",
        row: 436,
        excel_formula: "=C100/$C$111",
        computed_snapshot: 0.02439145683343124
    },
    {
        name: "n_c4_mole_fraction",
        desc: "n-C4 Mole Fraction",
        uom: null,
        section: "Fuel Gas",
        row: 437,
        excel_formula: "=C101/$C$111",
        computed_snapshot: 0.022769544751939978
    },
    {
        name: "c4_mole_fraction",
        desc: "C4= Mole Fraction",
        uom: null,
        section: "Fuel Gas",
        row: 438,
        excel_formula: "=C102/$C$111",
        computed_snapshot: 0
    },
    {
        name: "c5_mole_fraction",
        desc: "C5 Mole Fraction",
        uom: null,
        section: "Fuel Gas",
        row: 439,
        excel_formula: "=C103/$C$111",
        computed_snapshot: 0.004910942165975141
    },
    {
        name: "c6_mole_fraction",
        desc: "C6+ Mole Fraction",
        uom: null,
        section: "Fuel Gas",
        row: 440,
        excel_formula: "=C104/$C$111",
        computed_snapshot: 0
    },
    {
        name: "n2_mole_fraction",
        desc: "N2 Mole Fraction",
        uom: null,
        section: "Fuel Gas",
        row: 441,
        excel_formula: "=C105/$C$111",
        computed_snapshot: 0
    },
    {
        name: "h2_mole_fraction",
        desc: "H2 Mole Fraction",
        uom: null,
        section: "Fuel Gas",
        row: 442,
        excel_formula: "=C106/$C$111",
        computed_snapshot: 0.46458612725996706
    },
    {
        name: "v_02_argon_mole_fraction",
        desc: "02/Argon Mole Fraction",
        uom: null,
        section: "Fuel Gas",
        row: 443,
        excel_formula: "=C107/$C$111",
        computed_snapshot: 0
    },
    {
        name: "co_mole_fraction",
        desc: "CO Mole Fraction",
        uom: null,
        section: "Fuel Gas",
        row: 444,
        excel_formula: "=C108/$C$111",
        computed_snapshot: 0
    },
    {
        name: "co2_mole_fraction",
        desc: "CO2 Mole Fraction",
        uom: null,
        section: "Fuel Gas",
        row: 445,
        excel_formula: "=C109/$C$111",
        computed_snapshot: 0.0011677198173640107
    },
    {
        name: "h2s_mole_fraction",
        desc: "H2S Mole Fraction",
        uom: null,
        section: "Fuel Gas",
        row: 446,
        excel_formula: "=C110/$C$111",
        computed_snapshot: 5.838599086820054e-07
    },
    {
        name: "c1_kg_kg_mole",
        desc: "C1 kg / kg mole",
        uom: "kg / kg mole",
        section: "Mw",
        row: 448,
        excel_formula: "=IF(C431=\"\",\"\",C431*16.043)",
        computed_snapshot: 5.370030270542522
    },
    {
        name: "c2_kg_kg_mole",
        desc: "C2 kg / kg mole",
        uom: "kg / kg mole",
        section: "Mw",
        row: 449,
        excel_formula: "=IF(C432=\"\",\"\",C432*30.07)",
        computed_snapshot: 2.6461989381712625
    },
    {
        name: "c2_kg_kg_mole_composition",
        desc: "C2= kg / kg mole",
        uom: "kg / kg mole",
        section: "Mw",
        row: 450,
        excel_formula: "=IF(C433=\"\",\"\",C433*28.054)",
        computed_snapshot: 0
    },
    {
        name: "c3_kg_kg_mole",
        desc: "C3 kg / kg mole",
        uom: "kg / kg mole",
        section: "Mw",
        row: 451,
        excel_formula: "=IF(C434=\"\",\"\",C434*44.097)",
        computed_snapshot: 2.6213469647709564
    },
    {
        name: "c3_kg_kg_mole_composition",
        desc: "C3= kg / kg mole",
        uom: "kg / kg mole",
        section: "Mw",
        row: 452,
        excel_formula: "=IF(C435=\"\",\"\",C435*42.081)",
        computed_snapshot: 0
    },
    {
        name: "i_c4_kg_kg_mole",
        desc: "i-C4 kg / kg mole",
        uom: "kg / kg mole",
        section: "Mw",
        row: 453,
        excel_formula: "=IF(C436=\"\",\"\",C436*58.124)",
        computed_snapshot: 1.4177290369863573
    },
    {
        name: "n_c4_kg_kg_mole",
        desc: "n-C4 kg / kg mole",
        uom: "kg / kg mole",
        section: "Mw",
        row: 454,
        excel_formula: "=IF(C437=\"\",\"\",C437*58.124)",
        computed_snapshot: 1.3234570191617594
    },
    {
        name: "c4_kg_kg_mole",
        desc: "C4= kg / kg mole",
        uom: "kg / kg mole",
        section: "Mw",
        row: 455,
        excel_formula: "=IF(C438=\"\",\"\",C438*56.108)",
        computed_snapshot: 0
    },
    {
        name: "c5_kg_kg_mole",
        desc: "C5 kg / kg mole",
        uom: "kg / kg mole",
        section: "Mw",
        row: 456,
        excel_formula: "=IF(C439=\"\",\"\",C439*72.151)",
        computed_snapshot: 0.3543293882172724
    },
    {
        name: "c6_kg_kg_mole",
        desc: "C6+ kg / kg mole",
        uom: "kg / kg mole",
        section: "Mw",
        row: 457,
        excel_formula: "=IF(C440=\"\",\"\",C440*86.178)",
        computed_snapshot: 0
    },
    {
        name: "n2_kg_kg_mole",
        desc: "N2 kg / kg mole",
        uom: "kg / kg mole",
        section: "Mw",
        row: 458,
        excel_formula: "=IF(C441=\"\",\"\",C441*28.013)",
        computed_snapshot: 0
    },
    {
        name: "h2_kg_kg_mole",
        desc: "H2 kg / kg mole",
        uom: "kg / kg mole",
        section: "Mw",
        row: 459,
        excel_formula: "=IF(C442=\"\",\"\",C442*2.016)",
        computed_snapshot: 0.9366056325560936
    },
    {
        name: "v_02_argon_kg_kg_mole",
        desc: "02/Argon kg / kg mole",
        uom: "kg / kg mole",
        section: "Mw",
        row: 460,
        excel_formula: "=IF(C443=\"\",\"\",C443*31.999)",
        computed_snapshot: 0
    },
    {
        name: "co_kg_kg_mole",
        desc: "CO kg / kg mole",
        uom: "kg / kg mole",
        section: "Mw",
        row: 461,
        excel_formula: "=IF(C444=\"\",\"\",C444*28.01)",
        computed_snapshot: 0
    },
    {
        name: "co2_kg_kg_mole",
        desc: "CO2 kg / kg mole",
        uom: "kg / kg mole",
        section: "Mw",
        row: 462,
        excel_formula: "=IF(C445=\"\",\"\",C445*44.01)",
        computed_snapshot: 0.051391349162190104
    },
    {
        name: "h2s_kg_kg_mole",
        desc: "H2S kg / kg mole",
        uom: "kg / kg mole",
        section: "Mw",
        row: 463,
        excel_formula: "=IF(C446=\"\",\"\",C446*34.076)",
        computed_snapshot: 1.9895610248248017e-05
    },
    {
        name: "avg_mw_kg_kg_mole",
        desc: "AVG. MW kg / kg mole",
        uom: "kg / kg mole",
        section: "Mw",
        row: 464,
        excel_formula: "=IF(C448=\"\",\"\",SUM(C448:C463))",
        computed_snapshot: 14.721108495178662
    },
    {
        name: "c1_cp_total",
        desc: "C1",
        uom: "kcal / kg.K",
        section: "CP",
        row: 466,
        excel_formula: "=IF(C429=\"\",\"\",0.0776543*(C429/100)-0.00112162*(C429/100)^2-0.0000012072*(C429/100)^3+0.798622*(100/C429))",
        computed_snapshot: 0.5364330184499105
    },
    {
        name: "c2_cp_total",
        desc: "C2",
        uom: "kcal / kg.K",
        section: "CP",
        row: 467,
        excel_formula: "=IF(C429=\"\",\"\",0.0830087*(C429/100)-0.00189188*(C429/100)^2+0.0000147441*(C429/100)^3+0.143728*(100/C429))",
        computed_snapshot: 0.42525549300367865
    },
    {
        name: "c2_unsat_cp_total",
        desc: "C2=",
        uom: "kcal / kg.K",
        section: "CP",
        row: 468,
        excel_formula: "=IF(C429=\"\",\"\",0.0773807*(C429/100)-0.00233748*(C429/100)^2+0.0000280498*(C429/100)^3+0.101394*(100/C429))",
        computed_snapshot: 0.3756944805676734
    },
    {
        name: "c3_cp_total",
        desc: "C3",
        uom: "kcal / kg.K",
        section: "CP",
        row: 469,
        excel_formula: "=IF(C429=\"\",\"\",0.088012*(C429/100)-0.00241553*(C429/100)^2+0.0000255127*(C429/100)^3-0.033623*(100/C429))",
        computed_snapshot: 0.4062024364210942
    },
    {
        name: "c3_unsat_cp_total",
        desc: "C3=",
        uom: "kcal / kg.K",
        section: "CP",
        row: 470,
        excel_formula: "=IF(C429=\"\",\"\",0.0761423*(C429/100)-0.00212824*(C429/100)^2+0.0000230049*(C429/100)^3+0.066058*(100/C429))",
        computed_snapshot: 0.36786868461121097
    },
    {
        name: "i_c4_cp_total",
        desc: "i-C4",
        uom: "kcal / kg.K",
        section: "CP",
        row: 471,
        excel_formula: "=IF(C429=\"\",\"\",0.0904328*(C429/100)-0.00268123*(C429/100)^2+0.0000310858*(C429/100)^3-0.072466*(100/C429))",
        computed_snapshot: 0.4052854526196019
    },
    {
        name: "n_c4_cp_total",
        desc: "n-C4",
        uom: "kcal / kg.K",
        section: "CP",
        row: 472,
        excel_formula: "=IF(C429=\"\",\"\",0.0873284*(C429/100)-0.00244614*(C429/100)^2+0.0000263297*(C429/100)^3-0.000166*(100/C429))",
        computed_snapshot: 0.4078284804555893
    },
    {
        name: "c4_cp_total",
        desc: "C4=",
        uom: "kcal / kg.K",
        section: "CP",
        row: 473,
        excel_formula: "=IF(C429=\"\",\"\",0.0810215*(C429/100)-0.00244194*(C429/100)^2+0.0000289049*(C429/100)^3-0.021342*(100/C429))",
        computed_snapshot: 0.370085532225647
    },
    {
        name: "c5_cp_total",
        desc: "C5",
        uom: "kcal / kg.K",
        section: "CP",
        row: 474,
        excel_formula: "=IF(C429=\"\",\"\",0.0872614*(C429/100)-0.00249277*(C429/100)^2+0.0000274194*(C429/100)^3-0.004821*(100/C429))",
        computed_snapshot: 0.4053989731858856
    },
    {
        name: "c6_cp_total",
        desc: "C6+",
        uom: "kcal / kg.K",
        section: "CP",
        row: 475,
        excel_formula: "=IF(C429=\"\",\"\",0.08763*(C429/100)-0.00258687*(C429/100)^2+0.0000295908*(C429/100)^3-0.021653*(100/C429))",
        computed_snapshot: 0.4018764095677318
    },
    {
        name: "n2_cp_total",
        desc: "N2",
        uom: "kcal / kg.K",
        section: "CP",
        row: 476,
        excel_formula: "=IF(C429=\"\",\"\",0.0288541*(C429/100)-0.00118902*(C429/100)^2+0.0000185046*(C429/100)^3+0.663371*(100/C429))",
        computed_snapshot: 0.24662917387447642
    },
    {
        name: "h2_cp_total",
        desc: "H2",
        uom: "kcal / kg.K",
        section: "CP",
        row: 477,
        excel_formula: "=IF(C429=\"\",\"\",0.4383729*(C429/100)-0.021712*(C429/100)^2+0.0003856489*(C429/100)^3+8.629312*(100/C429))",
        computed_snapshot: 3.3897500322044243
    },
    {
        name: "v_02_argon_cp_total",
        desc: "02/Argon",
        uom: "kcal / kg.K",
        section: "CP",
        row: 478,
        excel_formula: "=IF(C429=\"\",\"\",0.0286895*(C429/100)-0.00121326*(C429/100)^2+0.0000186119*(C429/100)^3+0.518105*(100/C429))",
        computed_snapshot: 0.21839739250139317
    },
    {
        name: "co_cp_total",
        desc: "CO",
        uom: "kcal / kg.K",
        section: "CP",
        row: 479,
        excel_formula: "=IF(C429=\"\",\"\",0.0292794*(C429/100)-0.00119378*(C429/100)^2+0.0000182626*(C429/100)^3+0.653378*(100/C429))",
        computed_snapshot: 0.24693634437793316
    },
    {
        name: "co2_cp_total",
        desc: "CO2",
        uom: "kcal / kg.K",
        section: "CP",
        row: 480,
        excel_formula: "=IF(C429=\"\",\"\",0.0341626*(C429/100)-0.00143219*(C429/100)^2+0.0000219472*(C429/100)^3+0.297697*(100/C429))",
        computed_snapshot: 0.20187480513197617
    },
    {
        name: "h2s_cp_total",
        desc: "H2S",
        uom: "kcal / kg.K",
        section: "CP",
        row: 481,
        excel_formula: "=IF(C429=\"\",\"\",0.0323884*(C429/100)-0.00122936*(C429/100)^2+0.0000187648*(C429/100)^3+0.502249*(100/C429))",
        computed_snapshot: 0.23521382763360787
    },
    {
        name: "c1_cp_total_cp_specific",
        desc: "C1",
        uom: "kcal / kg.K",
        section: "CP",
        row: 483,
        excel_formula: "=IF(C466=\"\",\"\",C431*C466)",
        computed_snapshot: 0.1795587824717643
    },
    {
        name: "c2_cp_total_cp_specific",
        desc: "C2",
        uom: "kcal / kg.K",
        section: "CP",
        row: 484,
        excel_formula: "=IF(C467=\"\",\"\",C432*C467)",
        computed_snapshot: 0.03742303405513239
    },
    {
        name: "c2_unsat_cp_total_2",
        desc: "C2=",
        uom: "kcal / kg.K",
        section: "CP",
        row: 485,
        excel_formula: "=IF(C468=\"\",\"\",C433*C468)",
        computed_snapshot: 0
    },
    {
        name: "c3_cp_total_cp_specific",
        desc: "C3",
        uom: "kcal / kg.K",
        section: "CP",
        row: 486,
        excel_formula: "=IF(C469=\"\",\"\",C434*C469)",
        computed_snapshot: 0.024146711200195084
    },
    {
        name: "c3_unsat_cp_total_2",
        desc: "C3=",
        uom: "kcal / kg.K",
        section: "CP",
        row: 487,
        excel_formula: "=IF(C470=\"\",\"\",C435*C470)",
        computed_snapshot: 0
    },
    {
        name: "i_c4_cp_total_cp_specific",
        desc: "i-C4",
        uom: "kcal / kg.K",
        section: "CP",
        row: 488,
        excel_formula: "=IF(C471=\"\",\"\",C436*C471)",
        computed_snapshot: 0.009885502622788662
    },
    {
        name: "n_c4_cp_total_cp_specific",
        desc: "n-C4",
        uom: "kcal / kg.K",
        section: "CP",
        row: 489,
        excel_formula: "=IF(C472=\"\",\"\",C437*C472)",
        computed_snapshot: 0.009286068836849218
    },
    {
        name: "c4_cp_total_cp_specific",
        desc: "C4=",
        uom: "kcal / kg.K",
        section: "CP",
        row: 490,
        excel_formula: "=IF(C473=\"\",\"\",C438*C473)",
        computed_snapshot: 0
    },
    {
        name: "c5_cp_total_cp_specific",
        desc: "C5",
        uom: "kcal / kg.K",
        section: "CP",
        row: 491,
        excel_formula: "=IF(C474=\"\",\"\",C439*C474)",
        computed_snapshot: 0.001990890911461591
    },
    {
        name: "c6_cp_total_cp_specific",
        desc: "C6+",
        uom: "kcal / kg.K",
        section: "CP",
        row: 492,
        excel_formula: "=IF(C475=\"\",\"\",C440*C475)",
        computed_snapshot: 0
    },
    {
        name: "n2_cp_total_cp_specific",
        desc: "N2",
        uom: "kcal / kg.K",
        section: "CP",
        row: 493,
        excel_formula: "=IF(C476=\"\",\"\",C441*C476)",
        computed_snapshot: 0
    },
    {
        name: "h2_cp_total_cp_specific",
        desc: "H2",
        uom: "kcal / kg.K",
        section: "CP",
        row: 494,
        excel_formula: "=IF(C477=\"\",\"\",C442*C477)",
        computed_snapshot: 1.574830839841202
    },
    {
        name: "v_02_argon_cp_total_cp_specific",
        desc: "02/Argon",
        uom: "kcal / kg.K",
        section: "CP",
        row: 495,
        excel_formula: "=IF(C478=\"\",\"\",C443*C478)",
        computed_snapshot: 0
    },
    {
        name: "co_cp_total_cp_specific",
        desc: "CO",
        uom: "kcal / kg.K",
        section: "CP",
        row: 496,
        excel_formula: "=IF(C479=\"\",\"\",C444*C479)",
        computed_snapshot: 0
    },
    {
        name: "co2_cp_total_cp_specific",
        desc: "CO2",
        uom: "kcal / kg.K",
        section: "CP",
        row: 497,
        excel_formula: "=IF(C480=\"\",\"\",C445*C480)",
        computed_snapshot: 0.00023573321057910647
    },
    {
        name: "h2s_cp_total_cp_specific",
        desc: "H2S",
        uom: "kcal / kg.K",
        section: "CP",
        row: 498,
        excel_formula: "=IF(C481=\"\",\"\",C446*C481)",
        computed_snapshot: 1.3733192392290324e-07
    },
    {
        name: "cpf_kcal_kg_k",
        desc: "Cpf kcal / kg.K",
        uom: "kcal / kg.K",
        section: "CP",
        row: 499,
        excel_formula: "=IF(C483=\"\",\"\",SUM(C483:C498))",
        computed_snapshot: 1.8373577004818964
    },
    {
        name: "weight_h2s_in_fuel",
        desc: "Weight % H2S in Fuel",
        uom: null,
        section: "Acid dewpoint",
        row: 502,
        excel_formula: "=34.08/C464*C25",
        computed_snapshot: 0.0001345412245986086
    },
    {
        name: "entec_flue_gas_acid_dewpoint",
        desc: "ENTEC, Flue Gas Acid dewpoint",
        uom: "\u00b0F",
        section: "Acid dewpoint",
        row: 503,
        excel_formula: "=((279*C502^0.0363) if (C502<1.1) else (43.442*(LOG(C502))^2+13.516*LOG(C502)+277.8))",
        computed_snapshot: 201.87458804519386
    },
    {
        name: "api_533_flue_gas_acid_dewpoint",
        desc: "API 533, Flue Gas Acid dewpoint",
        uom: "\u00b0F",
        section: "Acid dewpoint",
        row: 504,
        excel_formula: "=IF(C502>0.5,-0.4468*C502^2+11.561*C502+269.07,151*C502+199.3)",
        computed_snapshot: 199.3203157249144
    },
    {
        name: "flue_gas_acid_dewpoint_acid_dewpoint",
        desc: "Flue Gas Acid dewpoint",
        uom: "\u00b0C",
        section: "Acid dewpoint",
        row: 505,
        excel_formula: "=(MAX(C503,C504)-32)/1.8",
        computed_snapshot: 94.37477113621881
    },
    {
        name: "ghg_Ton CO2/Kg Fuel",
        desc: "GHG",
        uom: "Ton CO2/Kg Fuel",
        section: "Fuel data",
        row: 508,
        excel_formula: "=C270/1000",
        computed_snapshot: None
    },
    {
        name: "ghg_Ton CO2/Nm3 Fuel",
        desc: "GHG",
        uom: "Ton CO2/Nm3 Fuel",
        section: "Fuel data",
        row: 509,
        excel_formula: "=C508*C464/22.414",
        computed_snapshot: None
    },
    {
        name: "ghg_Ton CO2/Gcal Fuel",
        desc: "GHG",
        uom: "Ton CO2/Gcal Fuel",
        section: "Fuel data",
        row: 510,
        excel_formula: "=C508*1000000/C190",
        computed_snapshot: None
    },
    {
        name: "ghg_Ton CO2/h",
        desc: "GHG Rate",
        uom: "Ton CO2/h",
        section: "Fuel data",
        row: 511,
        excel_formula: "=C508*C419",
        computed_snapshot: None
    },
    {
        name: "h2o",
        desc: "H2O",
        uom: "Kg/Kg Fuel",
        section: "Flue Gas- From Wet Analyzer Calcs",
        row: 515,
        excel_formula: "=C373",
        computed_snapshot: 2.4352726544101335
    },
    {
        name: "co2_wet",
        desc: "CO2",
        uom: "Kg/Kg Fuel",
        section: "Flue Gas- From Wet Analyzer Calcs",
        row: 516,
        excel_formula: "=C270",
        computed_snapshot: 2.6997287877411336
    },
    {
        name: "n2_wet",
        desc: "N2",
        uom: "Kg/Kg Fuel",
        section: "Flue Gas- From Wet Analyzer Calcs",
        row: 517,
        excel_formula: "=C350+0.79*C365",
        computed_snapshot: 16.893129749996127
    },
    {
        name: "o2",
        desc: "O2",
        uom: "Kg/Kg Fuel",
        section: "Flue Gas- From Wet Analyzer Calcs",
        row: 518,
        excel_formula: "=0.21*C365",
        computed_snapshot: 0.9350709334543161
    },
    {
        name: "h2o_wet",
        desc: "H2O",
        uom: "Kg/h",
        section: "Flue Gas- From Wet Analyzer Calcs",
        row: 520,
        excel_formula: "=C515*$C$419",
        computed_snapshot: 1412.8326500439543
    },
    {
        name: "co2_wet_wet_kg_hr",
        desc: "CO2",
        uom: "Kg/h",
        section: "Flue Gas- From Wet Analyzer Calcs",
        row: 521,
        excel_formula: "=C516*$C$419",
        computed_snapshot: 1566.257876988374
    },
    {
        name: "n2_wet_wet_kg_hr",
        desc: "N2",
        uom: "Kg/h",
        section: "Flue Gas- From Wet Analyzer Calcs",
        row: 522,
        excel_formula: "=C517*$C$419",
        computed_snapshot: 9800.613179391383
    },
    {
        name: "o2_wet",
        desc: "O2",
        uom: "Kg/h",
        section: "Flue Gas- From Wet Analyzer Calcs",
        row: 523,
        excel_formula: "=C518*$C$419",
        computed_snapshot: 542.4849420860143
    },
    {
        name: "h2o_wet_wet_nm3_hr",
        desc: "H2O",
        uom: "Nm3/h",
        section: "Flue Gas- From Wet Analyzer Calcs",
        row: 525,
        excel_formula: "=C520/18.015*22.414",
        computed_snapshot: 1757.825757318079
    },
    {
        name: "co2_wet_wet_nm3_hr",
        desc: "CO2",
        uom: "Nm3/h",
        section: "Flue Gas- From Wet Analyzer Calcs",
        row: 526,
        excel_formula: "=C521/44.01*22.414",
        computed_snapshot: 797.6847092664717
    },
    {
        name: "n2_wet_wet_nm3_hr",
        desc: "N2",
        uom: "Nm3/h",
        section: "Flue Gas- From Wet Analyzer Calcs",
        row: 527,
        excel_formula: "=C522/28.013*22.414",
        computed_snapshot: 7841.7500375853515
    },
    {
        name: "o2_wet_wet_nm3_hr",
        desc: "O2",
        uom: "Nm3/h",
        section: "Flue Gas- From Wet Analyzer Calcs",
        row: 528,
        excel_formula: "=C523/31.999*22.414",
        computed_snapshot: 379.9886712683498
    },
    {
        name: "total_flue_gases",
        desc: "Total Flue Gases",
        uom: "Nm3/h",
        section: "Flue Gas- From Wet Analyzer Calcs",
        row: 529,
        excel_formula: "=SUM(C525:C528)",
        computed_snapshot: 10777.249175438252
    },
    {
        name: "h2o_dry",
        desc: "H2O",
        uom: "Kg/Kg Fuel",
        section: "Flue Gas- From Dry Analyzer Calcs",
        row: 532,
        excel_formula: "=C373",
        computed_snapshot: 2.4352726544101335
    },
    {
        name: "co2_dry",
        desc: "CO2",
        uom: "Kg/Kg Fuel",
        section: "Flue Gas- From Dry Analyzer Calcs",
        row: 533,
        excel_formula: "=C270",
        computed_snapshot: 2.6997287877411336
    },
    {
        name: "n2_dry",
        desc: "N2",
        uom: "Kg/Kg Fuel",
        section: "Flue Gas- From Dry Analyzer Calcs",
        row: 534,
        excel_formula: "=C350+0.79*C369",
        computed_snapshot: 17.653818154719126
    },
    {
        name: "o2_dry",
        desc: "O2",
        uom: "Kg/Kg Fuel",
        section: "Flue Gas- From Dry Analyzer Calcs",
        row: 535,
        excel_formula: "=0.21*C369",
        computed_snapshot: 1.137279243570556
    },
    {
        name: "h2o_dry_dry_kg_hr",
        desc: "H2O",
        uom: "Kg/h",
        section: "Flue Gas- From Dry Analyzer Calcs",
        row: 537,
        excel_formula: "=C532*$C$419",
        computed_snapshot: 1412.8326500439543
    },
    {
        name: "co2_dry_dry_kg_hr",
        desc: "CO2",
        uom: "Kg/h",
        section: "Flue Gas- From Dry Analyzer Calcs",
        row: 538,
        excel_formula: "=C533*$C$419",
        computed_snapshot: 1566.257876988374
    },
    {
        name: "n2_dry_dry_kg_hr",
        desc: "N2",
        uom: "Kg/h",
        section: "Flue Gas- From Dry Analyzer Calcs",
        row: 539,
        excel_formula: "=C534*$C$419",
        computed_snapshot: 10241.929437247043
    },
    {
        name: "o2_dry_dry_kg_hr",
        desc: "O2",
        uom: "Kg/h",
        section: "Flue Gas- From Dry Analyzer Calcs",
        row: 540,
        excel_formula: "=C535*$C$419",
        computed_snapshot: 659.7968587311898
    },
    {
        name: "h2o_dry_dry_nm3_hr",
        desc: "H2O",
        uom: "Nm3/h",
        section: "Flue Gas- From Dry Analyzer Calcs",
        row: 542,
        excel_formula: "=C537/18.015*22.414",
        computed_snapshot: 1757.825757318079
    },
    {
        name: "co2_dry_dry_nm3_hr",
        desc: "CO2",
        uom: "Nm3/h",
        section: "Flue Gas- From Dry Analyzer Calcs",
        row: 543,
        excel_formula: "=C538/44.01*22.414",
        computed_snapshot: 797.6847092664717
    },
    {
        name: "n2_dry_dry_nm3_hr",
        desc: "N2",
        uom: "Nm3/h",
        section: "Flue Gas- From Dry Analyzer Calcs",
        row: 544,
        excel_formula: "=C539/28.013*22.414",
        computed_snapshot: 8194.859758199951
    },
    {
        name: "o2_dry_dry_nm3_hr",
        desc: "O2",
        uom: "Nm3/h",
        section: "Flue Gas- From Dry Analyzer Calcs",
        row: 545,
        excel_formula: "=C540/31.999*22.414",
        computed_snapshot: 462.16090476580166
    },
    {
        name: "total_flue_gases_dry",
        desc: "Total Flue Gases",
        uom: "Nm3/h",
        section: "Flue Gas- From Dry Analyzer Calcs",
        row: 546,
        excel_formula: "=SUM(C542:C545)",
        computed_snapshot: 11212.531129550303
    }
];

// Total: 406 formulas


/**
 * Row to Input Name Mapping
 */
export const ROW_TO_INPUT = {
    3: 'fuel_gas_flow_corrected',
    4: 'fuel_gas_temp',
    5: 'air_temperature',
    6: 'o2_analyzer',
    7: 'stack_temp',
    8: 'arch_temp_bwt',
    9: 'fuel_gas_composition',
    10: 'c1',
    11: 'c2',
    12: 'c2_unsat',
    13: 'c3',
    14: 'c3_unsat',
    15: 'i_c4',
    16: 'n_c4',
    17: 'c4_unsat',
    18: 'c5',
    19: 'c6',
    20: 'n2',
    21: 'h2',
    22: 'O2_argon',
    23: 'co',
    24: 'co2',
    25: 'h2s',
    26: 'trends',
    27: 'burner_pressure',
    28: 'draft_pressure',
    29: 'min_skin_coils_temp',
    30: 'max_skin_coils_temp',
    31: 'avg_skin_coils_temp',
    32: 'continuous_emission_monitoring_system_cems',
    33: 'dust_analyzer',
    34: 'flue_gas_sox_analyzer',
    35: 'flue_gas_nox_analyzer',
    36: 'flue_gas_co_analyzer',
    37: 'flue_gas_o2_analyzer',
    38: 'flue_gas_flow',
    39: 'flue_gas_pressure',
    40: 'flue_gas_temp',
    41: 'constants',
    42: 'sea_level_pressure',
    43: 'relative_humidity',
    44: 'altitude',
    45: 'radiation_loss',
};

/**
 * Row to Output Name Mapping
 */
export const ROW_TO_OUTPUT = {
    50: 'molecular_weight',
    51: 'lower_heating_value',
    52: 'lower_heating_value_nm3',
    53: 'ghg_Ton CO2/Kg Fuel',
    54: 'ghg_Ton CO2/Nm3 Fuel',
    55: 'ghg_Ton CO2/Gcal Fuel',
    56: 'flue_gas_acid_dewpoint',
    59: 'excess_air',
    60: 'thermal_efficiency',
    61: 'fuel_efficiency',
    62: 'heater_librated_heat',
    63: 'absorbed_duty',
    64: 'radiant_duty',
    65: 'convection_duty',
    66: 'flue_gas_flow',
    67: 'ghg_rate',
    68: 'expected_o2_dry_analyzer',
    71: 'excess_air_dry',
    72: 'thermal_efficiency_dry',
    73: 'fuel_efficiency_dry',
    74: 'heater_librated_heat_dry',
    75: 'absorbed_duty_dry',
    76: 'radiant_duty_dry',
    77: 'convection_duty_dry',
    78: 'flue_gas_flow_rate',
    79: 'ghg_rate_dry',
    80: 'expected_o2_wet_analyzer',
    85: 'actual_air_pressur',
    86: 'stuaration_vapor_pressure',
    87: 'water_vapor_pressure',
    88: 'water_vapor_pressure_mbar',
    89: 'stack_temp_before_damper_calculated',
    90: 'bwt_temp_calculated',
    91: 'air_temperature_calculated',
    92: 'air_temperature',
    95: 'c1',
    96: 'c2',
    97: 'c2_fuel_gas',
    98: 'c3',
    99: 'c3_fuel_gas',
    100: 'i_c4',
    101: 'n_c4',
    102: 'c4',
    103: 'c5',
    104: 'c6',
    105: 'n2',
    106: 'h2',
    107: 'v_02_argon',
    108: 'co',
    109: 'co2',
    110: 'h2s',
    111: 'total',
    115: 'c1_mw',
    116: 'c2_mw',
    117: 'c2_unsat_mw',
    118: 'c3_mw',
    119: 'c3_unsat_mw',
    120: 'i_c4_mw',
    121: 'n_c4_mw',
    122: 'c4_mw',
    123: 'c5_mw',
    124: 'c6_mw',
    125: 'n2_mw',
    126: 'h2_mw',
    127: 'v_02_argon_mw',
    128: 'co_mw',
    129: 'co2_mw',
    130: 'h2s_mw',
    134: 'c1_mass_kg',
    135: 'c2_mass_kg',
    136: 'c2_unsat_mass_kg',
    137: 'c3_mass_kg',
    138: 'c3_unsat_mass_kg',
    139: 'i_c4_mass_kg',
    140: 'n_c4_mass_kg',
    141: 'c4_mass_kg',
    142: 'c5_mass_kg',
    143: 'c6_mass_kg',
    144: 'n2_mass_kg',
    145: 'h2_mass_kg',
    146: 'v_02_argon_mass_kg',
    147: 'co_mass_kg',
    148: 'co2_mass_kg',
    149: 'h2s_mass_kg',
    150: 'total_mass_kg',
    154: 'c1_row_154',
    155: 'c2_row_155',
    156: 'c2_row_156',
    157: 'c3_row_157',
    158: 'c3_row_158',
    159: 'i_c4_row_159',
    160: 'n_c4_row_160',
    161: 'c4_row_161',
    162: 'c5_row_162',
    163: 'c6_row_163',
    164: 'n2_row_164',
    165: 'h2_row_165',
    166: 'v_02_argon_row_166',
    167: 'co_row_167',
    168: 'co2_row_168',
    169: 'h2s_row_169',
    173: 'c1_row_173',
    174: 'c2_row_174',
    175: 'c2_row_175',
    176: 'c3_row_176',
    177: 'c3_row_177',
    178: 'i_c4_row_178',
    179: 'n_c4_row_179',
    180: 'c4_row_180',
    181: 'c5_row_181',
    182: 'c6_row_182',
    183: 'n2_row_183',
    184: 'h2_row_184',
    185: 'v_02_argon_row_185',
    186: 'co_row_186',
    187: 'co2_row_187',
    188: 'h2s_row_188',
    189: 'total_row_189',
    190: 'total_per_kg_of_fuel_hl',
    194: 'c1_air_required_total',
    195: 'c2_air_required_total',
    196: 'c2_unsat_air_required_kg',
    197: 'c3_air_required_total',
    198: 'c3_unsat_air_required_kg',
    199: 'i_c4_air_required_total',
    200: 'n_c4_air_required_total',
    201: 'c4_air_required_total',
    202: 'c5_air_required_total',
    203: 'c6_air_required_total',
    204: 'n2_air_required_total',
    205: 'h2_air_required_total',
    206: 'v_02_argon_air_required_total',
    207: 'co_air_required_total',
    208: 'co2_air_required_total',
    209: 'h2s_air_required_total',
    213: 'c1_air_required_total_total_kg',
    214: 'c2_air_required_total_total_kg',
    215: 'c2_unsat_air_required_total',
    216: 'c3_air_required_total_total_kg',
    217: 'c3_unsat_air_required_total',
    218: 'i_c4_air_required_total_total_kg',
    219: 'n_c4_air_required_total_total_kg',
    220: 'c4_air_required_total_total_kg',
    221: 'c5_air_required_total_total_kg',
    222: 'c6_air_required_total_total_kg',
    223: 'n2_air_required_total_total_kg',
    224: 'h2_air_required_total_total_kg',
    225: 'v_02_argon_air_required_total_total_kg',
    226: 'co_air_required_total_total_kg',
    227: 'co2_air_required_total_total_kg',
    228: 'h2s_air_required_total_total_kg',
    229: 'total_air_required_total',
    230: 'total_per_kg_of_fuel',
    234: 'c1_co2_formed_total',
    235: 'c2_co2_formed_total',
    236: 'c2_unsat_co2_formed_kg',
    237: 'c3_co2_formed_total',
    238: 'c3_unsat_co2_formed_kg',
    239: 'i_c4_co2_formed_total',
    240: 'n_c4_co2_formed_total',
    241: 'c4_co2_formed_total',
    242: 'c5_co2_formed_total',
    243: 'c6_co2_formed_total',
    244: 'n2_co2_formed_total',
    245: 'h2_co2_formed_total',
    246: 'v_02_argon_co2_formed_total',
    247: 'co_co2_formed_total',
    248: 'co2_co2_formed_total',
    249: 'h2s_co2_formed_total',
    253: 'c1_co2_formed_total_co2_total_kg',
    254: 'c2_co2_formed_total_co2_total_kg',
    255: 'c2_unsat_co2_formed_total',
    256: 'c3_co2_formed_total_co2_total_kg',
    257: 'c3_unsat_co2_formed_total',
    258: 'i_c4_co2_formed_total_co2_total_kg',
    259: 'n_c4_co2_formed_total_co2_total_kg',
    260: 'c4_co2_formed_total_co2_total_kg',
    261: 'c5_co2_formed_total_co2_total_kg',
    262: 'c6_co2_formed_total_co2_total_kg',
    263: 'n2_co2_formed_total_co2_total_kg',
    264: 'h2_co2_formed_total_co2_total_kg',
    265: 'v_02_argon_co2_formed_total_co2_total_kg',
    266: 'co_co2_formed_total_co2_total_kg',
    267: 'co2_co2_formed_total_co2_total_kg',
    268: 'h2s_co2_formed_total_co2_total_kg',
    269: 'total_co2_formed_total',
    270: 'total_per_kg_of_fuel_co2_formed_total',
    274: 'c1_h2o_formed_total',
    275: 'c2_h2o_formed_total',
    276: 'c2_unsat_h2o_formed_total',
    277: 'c3_h2o_formed_total',
    278: 'c3_unsat_h2o_formed_total',
    279: 'i_c4_h2o_formed_total',
    280: 'n_c4_h2o_formed_total',
    281: 'c4_h2o_formed_total',
    282: 'c5_h2o_formed_total',
    283: 'c6_h2o_formed_total',
    284: 'n2_h2o_formed_total',
    285: 'h2_h2o_formed_total',
    286: 'v_02_argon_h2o_formed_total',
    287: 'co_h2o_formed_total',
    288: 'co2_h2o_formed_total',
    289: 'h2s_h2o_formed_total',
    293: 'c1_h2o_formed_total_h2o_total_kg',
    294: 'c2_h2o_formed_total_h2o_total_kg',
    295: 'c2_unsat_h2o_formed_total_2',
    296: 'c3_h2o_formed_total_h2o_total_kg',
    297: 'c3_unsat_h2o_formed_total_2',
    298: 'i_c4_h2o_formed_total_h2o_total_kg',
    299: 'n_c4_h2o_formed_total_h2o_total_kg',
    300: 'c4_h2o_formed_total_h2o_total_kg',
    301: 'c5_h2o_formed_total_h2o_total_kg',
    302: 'c6_h2o_formed_total_h2o_total_kg',
    303: 'n2_h2o_formed_total_h2o_total_kg',
    304: 'h2_h2o_formed_total_h2o_total_kg',
    305: 'v_02_argon_h2o_formed_total_h2o_total_kg',
    306: 'co_h2o_formed_total_h2o_total_kg',
    307: 'co2_h2o_formed_total_h2o_total_kg',
    308: 'h2s_h2o_formed_total_h2o_total_kg',
    309: 'total_h2o_formed_total',
    310: 'total_per_kg_of_fuel_h2o_formed_total',
    314: 'c1_n2_formed_total',
    315: 'c2_n2_formed_total',
    316: 'c2_unsat_n2_formed_total',
    317: 'c3_n2_formed_total',
    318: 'c3_unsat_n2_formed_total',
    319: 'i_c4_n2_formed_total',
    320: 'n_c4_n2_formed_total',
    321: 'c4_n2_formed_total',
    322: 'c5_n2_formed_total',
    323: 'c6_n2_formed_total',
    324: 'n2_n2_formed_total',
    325: 'h2_n2_formed_total',
    326: 'v_02_argon_n2_formed_total',
    327: 'co_n2_formed_total',
    328: 'co2_n2_formed_total',
    329: 'h2s_n2_formed_total',
    333: 'c1_n2_formed_total_n2_total_kg',
    334: 'c2_n2_formed_total_n2_total_kg',
    335: 'c2_unsat_n2_formed_total_2',
    336: 'c3_n2_formed_total_n2_total_kg',
    337: 'c3_unsat_n2_formed_total_2',
    338: 'i_c4_n2_formed_total_n2_total_kg',
    339: 'n_c4_n2_formed_total_n2_total_kg',
    340: 'c4_n2_formed_total_n2_total_kg',
    341: 'c5_n2_formed_total_n2_total_kg',
    342: 'c6_n2_formed_total_n2_total_kg',
    343: 'n2_n2_formed_total_n2_total_kg',
    344: 'h2_n2_formed_total_n2_total_kg',
    345: 'v_02_argon_n2_formed_total_n2_total_kg',
    346: 'co_n2_formed_total_n2_total_kg',
    347: 'co2_n2_formed_total_n2_total_kg',
    348: 'h2s_n2_formed_total_n2_total_kg',
    349: 'total_n2_formed_total',
    350: 'total_per_kg_of_fuel_n2_formed_total',
    353: 'moisture_in_air',
    356: 'wet_air_required',
    359: 'moisture',
    362: 'total_h2o_formed',
    365: 'excess_air_wet_ea_wet',
    366: 'excess_air_wet_m_ea_wet',
    369: 'excess_air_dry_ea_dry',
    370: 'excess_air_dry_m_ea_dry',
    373: 'total_h2o_formed_wet_m_h2o',
    374: 'total_h2o_formed_dry_m_h2o',
    377: 'h2o_enthalpy_stack_temp',
    378: 'co2_enthalpy_stack_temp',
    379: 'n2_enthalpy_stack_temp',
    380: 'o2_enthalpy_stack_temp',
    381: 'excess_air_enthalpy_stack_temp',
    382: 'stack_massic_heat_loss_wet_hs',
    383: 'stack_massic_heat_loss_dry_hs',
    386: 'h2o_enthalpy_stack_temp_bwt',
    387: 'co2_enthalpy_stack_temp_bwt',
    388: 'n2_enthalpy_stack_temp_bwt',
    389: 'o2_enthalpy_stack_temp_bwt',
    390: 'excess_air_enthalpy_stack_temp_bwt',
    391: 'bw_massic_heat_loss_wet_hbw',
    392: 'bw_massic_heat_loss_dry_hbw',
    395: 'specific_heat_capacity_of_oxygen_cp_oxygen',
    396: 'specific_heat_capacity_of_nitrogen_cp_nitrogen',
    397: 'specific_heat_capacity_of_the_air_cp_air',
    398: 'air_sensible_massic_heat_correction_wet_ha_wet',
    399: 'air_sensible_massic_heat_correction_dry_ha_dry',
    401: 'specific_heat_capacity_of_the_fuel_cpf',
    402: 'fuel_sensible_massic_heat_correction_hf',
    404: 'assumed_radiation_massic_heat_loss_hr',
    406: 'higher_massic_heat_value_wet_hh',
    407: 'higher_massic_heat_value_dry_hh',
    409: 'net_thermal_efficiency_wet_e',
    410: 'gross_thermal_efficiency_eg',
    411: 'fuel_thermal_efficiency_ef',
    413: 'net_thermal_efficiency_dry_e',
    414: 'gross_thermal_efficiency_eg_row_414',
    415: 'fuel_thermal_efficiency_ef_row_415',
    417: 'gap_between_dry_wet',
    419: 'fuel_gas_flow',
    420: 'heater_librated_heat_wet',
    421: 'absorbed_duty_wet',
    422: 'absorbed_duty_dry_row_422',
    423: 'radiant_duty_wet',
    424: 'radiant_duty_dry_row_424',
    425: 'convection_duty_wet',
    426: 'convection_duty_dry_row_426',
    428: 'fuel_gas_temp',
    429: 'temperature_in_rankine',
    431: 'c1_mole_fraction',
    432: 'c2_mole_fraction',
    433: 'c2_mole_fraction_composition',
    434: 'c3_mole_fraction',
    435: 'c3_mole_fraction_composition',
    436: 'i_c4_mole_fraction',
    437: 'n_c4_mole_fraction',
    438: 'c4_mole_fraction',
    439: 'c5_mole_fraction',
    440: 'c6_mole_fraction',
    441: 'n2_mole_fraction',
    442: 'h2_mole_fraction',
    443: 'v_02_argon_mole_fraction',
    444: 'co_mole_fraction',
    445: 'co2_mole_fraction',
    446: 'h2s_mole_fraction',
    448: 'c1_kg_kg_mole',
    449: 'c2_kg_kg_mole',
    450: 'c2_kg_kg_mole_composition',
    451: 'c3_kg_kg_mole',
    452: 'c3_kg_kg_mole_composition',
    453: 'i_c4_kg_kg_mole',
    454: 'n_c4_kg_kg_mole',
    455: 'c4_kg_kg_mole',
    456: 'c5_kg_kg_mole',
    457: 'c6_kg_kg_mole',
    458: 'n2_kg_kg_mole',
    459: 'h2_kg_kg_mole',
    460: 'v_02_argon_kg_kg_mole',
    461: 'co_kg_kg_mole',
    462: 'co2_kg_kg_mole',
    463: 'h2s_kg_kg_mole',
    464: 'avg_mw_kg_kg_mole',
    466: 'c1_cp_total',
    467: 'c2_cp_total',
    468: 'c2_unsat_cp_total',
    469: 'c3_cp_total',
    470: 'c3_unsat_cp_total',
    471: 'i_c4_cp_total',
    472: 'n_c4_cp_total',
    473: 'c4_cp_total',
    474: 'c5_cp_total',
    475: 'c6_cp_total',
    476: 'n2_cp_total',
    477: 'h2_cp_total',
    478: 'v_02_argon_cp_total',
    479: 'co_cp_total',
    480: 'co2_cp_total',
    481: 'h2s_cp_total',
    483: 'c1_cp_total_cp_specific',
    484: 'c2_cp_total_cp_specific',
    485: 'c2_unsat_cp_total_2',
    486: 'c3_cp_total_cp_specific',
    487: 'c3_unsat_cp_total_2',
    488: 'i_c4_cp_total_cp_specific',
    489: 'n_c4_cp_total_cp_specific',
    490: 'c4_cp_total_cp_specific',
    491: 'c5_cp_total_cp_specific',
    492: 'c6_cp_total_cp_specific',
    493: 'n2_cp_total_cp_specific',
    494: 'h2_cp_total_cp_specific',
    495: 'v_02_argon_cp_total_cp_specific',
    496: 'co_cp_total_cp_specific',
    497: 'co2_cp_total_cp_specific',
    498: 'h2s_cp_total_cp_specific',
    499: 'cpf_kcal_kg_k',
    502: 'weight_h2s_in_fuel',
    503: 'entec_flue_gas_acid_dewpoint',
    504: 'api_533_flue_gas_acid_dewpoint',
    505: 'flue_gas_acid_dewpoint_acid_dewpoint',
    508: 'ghg_Ton CO2/Kg Fuel',
    509: 'ghg_Ton CO2/Nm3 Fuel',
    510: 'ghg_Ton CO2/Gcal Fuel',
    511: 'ghg_Ton CO2/h',
    515: 'h2o',
    516: 'co2_wet',
    517: 'n2_wet',
    518: 'o2',
    520: 'h2o_wet',
    521: 'co2_wet_wet_kg_hr',
    522: 'n2_wet_wet_kg_hr',
    523: 'o2_wet',
    525: 'h2o_wet_wet_nm3_hr',
    526: 'co2_wet_wet_nm3_hr',
    527: 'n2_wet_wet_nm3_hr',
    528: 'o2_wet_wet_nm3_hr',
    529: 'total_flue_gases',
    532: 'h2o_dry',
    533: 'co2_dry',
    534: 'n2_dry',
    535: 'o2_dry',
    537: 'h2o_dry_dry_kg_hr',
    538: 'co2_dry_dry_kg_hr',
    539: 'n2_dry_dry_kg_hr',
    540: 'o2_dry_dry_kg_hr',
    542: 'h2o_dry_dry_nm3_hr',
    543: 'co2_dry_dry_nm3_hr',
    544: 'n2_dry_dry_nm3_hr',
    545: 'o2_dry_dry_nm3_hr',
    546: 'total_flue_gases_dry',
};
