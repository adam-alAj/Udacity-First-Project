import { Request, Response, NextFunction } from 'express';
import path from 'path';
import { validateQuery } from '../utils/validators';
import { resizeIfNotExist } from '../services/imageProcessor';

export const getResizedImage = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { filename, width, height } = validateQuery(req.query);
    const srcFolder = path.resolve('assets/full');
    const outFile = `${filename}_${width}x${height}`;
    const filePath = await resizeIfNotExist(
      srcFolder,
      filename,
      outFile,
      width,
      height,
    );
    res.sendFile(filePath);
  } catch (error) {
    next(error);
  }
}
  