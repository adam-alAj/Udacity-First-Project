"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getResizedImage = void 0;
const path_1 = __importDefault(require("path"));
const validators_1 = require("../utils/validators");
const imageProcessor_1 = require("../services/imageProcessor");
const getResizedImage = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { filename, width, height } = req.query;
        if (!(0, validators_1.validateQuery)({ filename, width, height })) {
            res.status(400).send('Invalid query parameters');
            return;
        }
        const srcPath = path_1.default.resolve('assets/full', `${filename}.jpg`);
        const outPath = path_1.default.resolve('assets/thumb', `resized_${width}x${height}_${filename}.jpg`);
        const filePath = yield (0, imageProcessor_1.resizeIfNotExist)(srcPath, outPath, Number(width), Number(height));
        res.sendFile(filePath);
    }
    catch (error) {
        next(error);
    }
});
exports.getResizedImage = getResizedImage;
