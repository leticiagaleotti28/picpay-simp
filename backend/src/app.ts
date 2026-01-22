import express from 'express';
import cors from 'cors';
import { userRoutes } from './routes/user.routes';
import { depositRoutes } from './routes/deposit.routes';
import { transferRoutes } from './routes/transfer.routes';
import { errorMiddleware } from './middlewares/errorMiddleware';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/users', userRoutes);
app.use('/deposit', depositRoutes);
app.use('/transfer', transferRoutes);

app.use(errorMiddleware);
export default app;
