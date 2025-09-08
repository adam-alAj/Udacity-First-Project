import express, { Application } from 'express';
import imageRoutes from './routes/images';
import { errorHandeler } from './middleware/errorHandler';

const app: Application = express();

app.use('/api/images', imageRoutes);
app.use(errorHandeler);
export default app;
