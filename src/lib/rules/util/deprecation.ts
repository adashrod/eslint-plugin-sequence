/* global console */

const warnedKeys = new Set<string>();

/**
 * Prints a deprecation warning, but only the first time it is requested for a given key in this process. EsLint
 * creates a new rule instance for every linted file, so without this the same warning would repeat for each file.
 *
 * @param key a unique identifier for the deprecation, e.g. "ordered-import-members:sortSpecifiersWithComments"
 * @param message the warning text to print
 */
export function warnDeprecatedOnce(key: string, message: string): void {
    if (warnedKeys.has(key)) {
        return;
    }
    warnedKeys.add(key);
    console.warn(message);
}

/**
 * Forgets which deprecation warnings have been printed, so they will print again. Intended for tests.
 */
export function resetDeprecationWarnings(): void {
    warnedKeys.clear();
}
