import express from 'express';
import { json } from 'body-parser';
import authRouter from './routes/auth';
import taskRouter from './routes/tasks';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(json());

app.use('/api/auth', authRouter);
app.use('/api/tasks', taskRouter);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
