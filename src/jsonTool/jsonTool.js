/* eslint-disable security/detect-non-literal-fs-filename */
import { readFileSync } from 'fs';

/**
 * Safely read and parse a JSON file. Logs an error and returns undefined if parsing fails.
 * @template [T=unknown]
 * @param {string} file
 * @returns {T|undefined}
 */
export function safeReadJson(file) {
    try {
        return /** @type {T} */ (JSON.parse(readFileSync(file, 'utf8')));
    } catch (err) {
        console.error(`Failed to parse JSON file ${file}`, err);
        return undefined;
    }
}
