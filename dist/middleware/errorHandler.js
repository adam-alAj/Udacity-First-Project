"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandeler = errorHandeler;
function errorHandeler(err, _req, res, _next) {
    let status = 500;
    if (err.message.includes('required'))
        status = 400;
    if (err.message.includes('not found'))
        status = 404;
    res.status(status).json({
        error: err.message,
    });
}
