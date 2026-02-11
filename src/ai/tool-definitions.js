/**
 * Tool Definitions for Claude Tool Use
 * 7 tools the AI can call to interact with the heater calculator
 */

export const TOOLS = [
    {
        name: 'fill_inputs',
        description: 'Fill one or more input fields in the heater calculator form with specified values. The AI cursor will visually navigate to each field, type the value character by character, and show a success animation. Use this to set fuel flow, temperatures, composition, or any of the 43 input parameters.',
        input_schema: {
            type: 'object',
            properties: {
                fields: {
                    type: 'array',
                    description: 'Array of fields to fill',
                    items: {
                        type: 'object',
                        properties: {
                            name: {
                                type: 'string',
                                description: 'The input field name (e.g. "fuel_gas_flow_corrected", "stack_temp", "c1")',
                            },
                            value: {
                                type: 'number',
                                description: 'The numeric value to set',
                            },
                        },
                        required: ['name', 'value'],
                    },
                },
                animate: {
                    type: 'boolean',
                    description: 'Whether to show visual typing animation (default true). Set false for bulk operations.',
                    default: true,
                },
            },
            required: ['fields'],
        },
    },
    {
        name: 'trigger_calculate',
        description: 'Click the Calculate button to run the heater efficiency calculation with current input values. The AI cursor will visually move to the button and click it. Always verify inputs are valid before calling this.',
        input_schema: {
            type: 'object',
            properties: {},
            required: [],
        },
    },
    {
        name: 'get_current_results',
        description: 'Read the current calculation results including KPIs (thermal efficiency, fuel efficiency, excess air, GHG rate), fuel data, performance metrics, and energy balance. Returns null values if no calculation has been run yet.',
        input_schema: {
            type: 'object',
            properties: {
                section: {
                    type: 'string',
                    enum: ['kpis', 'fuel_data', 'performance', 'energy_balance', 'all'],
                    description: 'Which results section to return. Use "all" for complete results.',
                    default: 'all',
                },
            },
            required: [],
        },
    },
    {
        name: 'get_current_inputs',
        description: 'Read the current values of all 43 input fields from the form. Use this to verify values before calculating, or to understand the current state.',
        input_schema: {
            type: 'object',
            properties: {
                section: {
                    type: 'string',
                    enum: ['operation', 'fuel', 'trends', 'cems', 'constants', 'all'],
                    description: 'Which input section to return. Use "all" for all inputs.',
                    default: 'all',
                },
            },
            required: [],
        },
    },
    {
        name: 'load_scenario',
        description: 'Load a predefined scenario that sets all 43 input fields to known values. Available scenarios: design_baseline, high_efficiency, low_efficiency, stress_test, optimal, high_excess_air, rich_fuel. The fields will be filled with visual animation.',
        input_schema: {
            type: 'object',
            properties: {
                scenario: {
                    type: 'string',
                    enum: [
                        'design_baseline',
                        'high_efficiency',
                        'low_efficiency',
                        'stress_test',
                        'optimal',
                        'high_excess_air',
                        'rich_fuel',
                    ],
                    description: 'The scenario preset to load',
                },
                auto_calculate: {
                    type: 'boolean',
                    description: 'Whether to automatically calculate after loading (default true)',
                    default: true,
                },
            },
            required: ['scenario'],
        },
    },
    {
        name: 'scroll_to_section',
        description: 'Scroll the page to a specific UI section for visibility.',
        input_schema: {
            type: 'object',
            properties: {
                section: {
                    type: 'string',
                    enum: [
                        'section-operation',
                        'section-fuel',
                        'section-trends',
                        'section-cems',
                        'section-constants',
                        'kpi-section',
                        'charts-section',
                        'details-section',
                    ],
                    description: 'The section ID to scroll to',
                },
            },
            required: ['section'],
        },
    },
    {
        name: 'show_insight',
        description: 'Display an engineering insight, tip, or industry best-practice card in the chat. Use this proactively after calculations to share relevant knowledge.',
        input_schema: {
            type: 'object',
            properties: {
                title: {
                    type: 'string',
                    description: 'Short title for the insight card',
                },
                text: {
                    type: 'string',
                    description: 'The insight content (markdown supported)',
                },
                category: {
                    type: 'string',
                    enum: ['tip', 'warning', 'info', 'benchmark'],
                    description: 'Category determines the card styling',
                    default: 'tip',
                },
            },
            required: ['title', 'text', 'category'],
        },
    },
];
