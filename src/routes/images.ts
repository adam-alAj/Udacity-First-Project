import { Router } from 'express';
import { getResizedImage } from '../controllers/imageController';

const router = Router();

router.get('/', getResizedImage);
export default router;
