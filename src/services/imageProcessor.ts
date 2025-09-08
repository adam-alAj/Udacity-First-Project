import sharp from 'sharp';
import fs from 'fs/promises';
import path from 'path';

export async function resizeIfNotExist(
  srcFolder: string,
  filename: string,
  out: string,
  width: number,
  height: number,
): Promise<string> {

  const files = await fs.readdir(srcFolder);
  const found = files.find(f => path.parse(f).name === filename);
  if (!found) throw new Error('image not found');
  const ext = path.extname(found);
  const srcPath = path.join(srcFolder, ext);
  const outFolder = path.resolve('assets/thumb');
  const outFile = `${filename}_${width}x${height}${ext}`;
  const outPath = path.join(outFolder, outFile);
  // Check if output file already exists
  try {
    await fs.access(outPath);
    // File exists, return output path
    return outPath;
  } catch {
    await fs.mkdir(outFolder, { recursive: true });    // File does not exist, resize and save
    await sharp(srcPath).resize(width, height, { fit: 'cover' }).toFile(outPath);
    return outPath;
  }
}
