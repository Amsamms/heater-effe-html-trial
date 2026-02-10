/**
 * Dependency Resolver - Topological Sort for Formula Calculation Order
 * Determines the correct order to calculate formulas based on dependencies
 */

import { extractDependencies } from './translator.js';

/**
 * Get the calculation order using topological sort (Kahn's algorithm)
 * @param {Array} specs - Array of formula specifications
 * @param {Object} rowToSpec - Mapping of row numbers to specs
 * @returns {Array} - Specs in correct calculation order
 */
export function getCalculationOrder(specs, rowToSpec) {
    // Build dependency graph
    const deps = {};      // row → Set of rows it depends on
    const revDeps = {};   // row → Set of rows that depend on it

    // Initialize
    specs.forEach(spec => {
        if (spec.row != null) {
            deps[spec.row] = new Set();
            revDeps[spec.row] = new Set();
        }
    });

    // Build dependency edges
    specs.forEach(spec => {
        if (!spec.excel_formula || spec.row == null) return;

        // Find all cell references (C123) in the formula
        const dependencies = extractDependencies(spec.excel_formula);

        dependencies.forEach(depRow => {
            // Only consider dependencies on other calculated outputs (not inputs)
            if (rowToSpec[depRow]) {
                deps[spec.row].add(depRow);
                if (!revDeps[depRow]) revDeps[depRow] = new Set();
                revDeps[depRow].add(spec.row);
            }
        });
    });

    // Find initial nodes (those with no dependencies on other outputs)
    const queue = [];
    specs.forEach(spec => {
        if (spec.row != null && deps[spec.row].size === 0) {
            queue.push(spec);
        }
    });

    // Perform topological sort
    const orderedSpecs = [];
    const processed = new Set();

    while (queue.length > 0) {
        const spec = queue.shift();

        if (processed.has(spec.row)) continue;

        orderedSpecs.push(spec);
        processed.add(spec.row);

        // For each downstream node that depended on this one
        const dependents = revDeps[spec.row] || new Set();
        const sortedDependents = Array.from(dependents).sort((a, b) => a - b);

        sortedDependents.forEach(dependentRow => {
            // Remove the dependency we just satisfied
            deps[dependentRow].delete(spec.row);

            // If it has no other dependencies, add it to the queue
            if (deps[dependentRow].size === 0) {
                queue.push(rowToSpec[dependentRow]);
            }
        });
    }

    // Check for circular dependencies
    if (orderedSpecs.length < specs.filter(s => s.row != null).length) {
        console.warn('Warning: Circular dependencies detected or some specs have no row');
        // Find which specs weren't processed
        const unprocessed = specs.filter(s => s.row != null && !processed.has(s.row));
        console.warn('Unprocessed specs:', unprocessed.map(s => `${s.name} (row ${s.row})`));
    }

    return orderedSpecs;
}

/**
 * Build a mapping from row number to spec
 * @param {Array} specs - Array of formula specifications
 * @returns {Object} - Map of row → spec
 */
export function buildRowToSpecMap(specs) {
    const map = {};
    specs.forEach(spec => {
        if (spec.row != null) {
            map[spec.row] = spec;
        }
    });
    return map;
}

/**
 * Analyze dependencies for a spec
 * @param {Object} spec - Formula specification
 * @param {Object} rowToSpec - Mapping of row numbers to specs
 * @returns {Object} - Dependency analysis
 */
export function analyzeDependencies(spec, rowToSpec) {
    if (!spec.excel_formula) {
        return { dependencies: [], isLeaf: true, depth: 0 };
    }

    const depRows = extractDependencies(spec.excel_formula);
    const dependencies = depRows
        .filter(row => rowToSpec[row])
        .map(row => ({
            row,
            name: rowToSpec[row].name,
            desc: rowToSpec[row].desc
        }));

    return {
        dependencies,
        isLeaf: dependencies.length === 0,
        depth: calculateDepth(spec, rowToSpec, new Set())
    };
}

/**
 * Calculate the depth of a spec in the dependency tree
 * @param {Object} spec - Formula specification
 * @param {Object} rowToSpec - Mapping of row numbers to specs
 * @param {Set} visited - Set of visited rows (to prevent infinite recursion)
 * @returns {number} - Depth (0 for leaf nodes)
 */
function calculateDepth(spec, rowToSpec, visited) {
    if (!spec.excel_formula || visited.has(spec.row)) {
        return 0;
    }

    visited.add(spec.row);

    const depRows = extractDependencies(spec.excel_formula);
    if (depRows.length === 0) return 0;

    const depths = depRows
        .filter(row => rowToSpec[row] && !visited.has(row))
        .map(row => calculateDepth(rowToSpec[row], rowToSpec, new Set(visited)));

    return depths.length > 0 ? Math.max(...depths) + 1 : 0;
}

/**
 * Get statistics about the dependency graph
 * @param {Array} specs - Array of formula specifications
 * @param {Object} rowToSpec - Mapping of row numbers to specs
 * @returns {Object} - Statistics
 */
export function getDependencyStatistics(specs, rowToSpec) {
    let totalDeps = 0;
    let maxDeps = 0;
    let maxDepth = 0;
    const leafNodes = [];
    const complexNodes = [];

    specs.forEach(spec => {
        if (!spec.excel_formula) return;

        const analysis = analyzeDependencies(spec, rowToSpec);
        const depCount = analysis.dependencies.length;

        totalDeps += depCount;
        maxDeps = Math.max(maxDeps, depCount);
        maxDepth = Math.max(maxDepth, analysis.depth);

        if (analysis.isLeaf) {
            leafNodes.push(spec);
        } else if (depCount > 5) {
            complexNodes.push({ spec, depCount, depth: analysis.depth });
        }
    });

    return {
        totalFormulas: specs.length,
        totalDependencies: totalDeps,
        averageDependencies: (totalDeps / specs.length).toFixed(2),
        maxDependencies: maxDeps,
        maxDepth,
        leafNodeCount: leafNodes.length,
        complexNodeCount: complexNodes.length,
        complexNodes: complexNodes.sort((a, b) => b.depCount - a.depCount).slice(0, 10)
    };
}

/**
 * Visualize the dependency chain for a spec
 * @param {Object} spec - Formula specification
 * @param {Object} rowToSpec - Mapping of row numbers to specs
 * @param {number} maxDepth - Maximum depth to traverse
 * @returns {string} - Text visualization
 */
export function visualizeDependencyChain(spec, rowToSpec, maxDepth = 3) {
    const lines = [];

    function traverse(currentSpec, depth, prefix) {
        if (depth > maxDepth || !currentSpec) return;

        const indent = '  '.repeat(depth);
        lines.push(`${indent}${prefix}${currentSpec.name} (row ${currentSpec.row})`);

        if (currentSpec.excel_formula) {
            const depRows = extractDependencies(currentSpec.excel_formula);
            depRows.slice(0, 5).forEach((row, i) => {
                const depSpec = rowToSpec[row];
                const isLast = i === depRows.length - 1;
                const connector = isLast ? '└─ ' : '├─ ';
                if (depSpec) {
                    traverse(depSpec, depth + 1, connector);
                }
            });

            if (depRows.length > 5) {
                lines.push(`${indent}  ... and ${depRows.length - 5} more`);
            }
        }
    }

    traverse(spec, 0, '');
    return lines.join('\n');
}
