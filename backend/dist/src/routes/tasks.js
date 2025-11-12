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
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const client_1 = require("@prisma/client");
const middleware_1 = require("../middleware");
const router = (0, express_1.Router)();
const prisma = new client_1.PrismaClient();
router.use(middleware_1.protect);
router.get('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const tasks = yield prisma.task.findMany({
        where: { authorId: req.userId },
    });
    res.json(tasks);
}));
router.post('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { title, description } = req.body;
    const task = yield prisma.task.create({
        data: {
            title,
            description,
            authorId: req.userId,
        },
    });
    res.status(201).json(task);
}));
router.put('/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const { title, description, status } = req.body;
    const task = yield prisma.task.findUnique({ where: { id: Number(id) } });
    if ((task === null || task === void 0 ? void 0 : task.authorId) !== req.userId) {
        return res.status(403).json({ error: 'You are not authorized to update this task.' });
    }
    const updatedTask = yield prisma.task.update({
        where: { id: Number(id) },
        data: {
            title,
            description,
            status,
        },
    });
    res.json(updatedTask);
}));
router.delete('/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const task = yield prisma.task.findUnique({ where: { id: Number(id) } });
    if ((task === null || task === void 0 ? void 0 : task.authorId) !== req.userId) {
        return res.status(403).json({ error: 'You are not authorized to delete this task.' });
    }
    yield prisma.task.delete({ where: { id: Number(id) } });
    res.status(204).send();
}));
exports.default = router;
