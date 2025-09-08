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
exports.resizeIfNotExist = resizeIfNotExist;
const sharp_1 = __importDefault(require("sharp"));
const promises_1 = __importDefault(require("fs/promises"));
const path_1 = __importDefault(require("path"));
function resizeIfNotExist(filename, out, width, height) {
    return __awaiter(this, void 0, void 0, function* () {
        const ext = path_1.default.extname(filename);
        const base = path_1.default.basename(filename, ext);
        const outFile = `${base}_${width}x${height}${ext}`;
        const outPath = path_1.default.join(out, outFile);
        // Check if output file already exists
        try {
            yield promises_1.default.access(outPath);
            // File exists, return output path
            return outPath;
        }
        catch (_a) {
            yield promises_1.default.mkdir(out, { recursive: true });
            const src = path_1.default.resolve('assets/full', filename);
            // File does not exist, resize and save
            yield (0, sharp_1.default)(src).resize(width, height, { fit: 'cover' }).toFile(outPath);
            return outPath;
        }
    });
}
