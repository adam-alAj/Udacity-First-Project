import { ParsedQs } from 'qs';

interface ValidQuery {
  filename: string;
  width: number;
  height: number;
}

export function validateQuery(q: ParsedQs): ValidQuery {
  const filename = q.filename as string;
  const widthSrt = q.width as string;
  const heightStr = q.height as string;

  if (!filename) {
    throw new Error('Filename is required');
  }

  if (!widthSrt || !heightStr) {
    throw new Error('Width and height are required');
  }
  const width = Number(widthSrt);
  const height = Number(heightStr);
  if (Number.isNaN(width) || Number.isNaN(height)) {
    throw new Error('Width and height must be numbers');
  }
  if (width <= 0 || height <= 0) {
    throw new Error('Width and height must be positive numbers');
  }
  return { filename, width, height };
}
