"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateQuery = validateQuery;
function validateQuery(q) {
    const filename = q.filename;
    const widthSrt = q.width;
    const heightStr = q.height;
    if (!filename) {
        throw new Error('Filename is required');
    }
    if (!widthSrt || !heightStr) {
        throw new Error('Width and height are required');
    }
    const width = Number(widthSrt);
    const height = Number(heightStr);
    if (Number.isNaN(width) || Number.isNaN(height)) {
        throw new Error('Width and height must be numbers');
    }
    if (width <= 0 || height <= 0) {
        throw new Error('Width and height must be positive numbers');
    }
    return { filename, width, height };
}
