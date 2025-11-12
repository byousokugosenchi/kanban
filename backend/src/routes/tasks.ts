import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { protect, AuthRequest } from '../middleware';

const router = Router();
const prisma = new PrismaClient();

router.use(protect);

router.get('/', async (req: AuthRequest, res) => {
  const tasks = await prisma.task.findMany({
    where: { authorId: req.userId },
  });
  res.json(tasks);
});

router.post('/', async (req: AuthRequest, res) => {
  const { title, description } = req.body;
  const task = await prisma.task.create({
    data: {
      title,
      description,
      authorId: req.userId!,
    },
  });
  res.status(201).json(task);
});

router.put('/:id', async (req: AuthRequest, res) => {
  const { id } = req.params;
  const { title, description, status } = req.body;

  const task = await prisma.task.findUnique({ where: { id: Number(id) } });

  if (task?.authorId !== req.userId) {
    return res.status(403).json({ error: 'You are not authorized to update this task.' });
  }

  const updatedTask = await prisma.task.update({
    where: { id: Number(id) },
    data: {
      title,
      description,
      status,
    },
  });
  res.json(updatedTask);
});

router.delete('/:id', async (req: AuthRequest, res) => {
  const { id } = req.params;

  const task = await prisma.task.findUnique({ where: { id: Number(id) } });

  if (task?.authorId !== req.userId) {
    return res.status(403).json({ error: 'You are not authorized to delete this task.' });
  }

  await prisma.task.delete({ where: { id: Number(id) } });
  res.status(204).send();
});

export default router;
