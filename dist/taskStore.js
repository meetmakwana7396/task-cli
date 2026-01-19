"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readTasks = readTasks;
exports.writeTasks = writeTasks;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const FILE_PATH = path_1.default.join(process.cwd(), "tasks.json");
function ensureFile() {
    if (!fs_1.default.existsSync(FILE_PATH)) {
        fs_1.default.writeFileSync(FILE_PATH, JSON.stringify([], null, 2));
    }
}
function readTasks() {
    ensureFile();
    const data = fs_1.default.readFileSync(FILE_PATH, "utf-8");
    return JSON.parse(data);
}
function writeTasks(tasks) {
    fs_1.default.writeFileSync(FILE_PATH, JSON.stringify(tasks, null, 2));
}
//# sourceMappingURL=taskStore.js.map