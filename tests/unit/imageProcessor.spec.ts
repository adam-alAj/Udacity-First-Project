import { resizeIfNotExist } from '../../src/services/imageProcessor';
import path from 'path';
import fs from 'fs/promises';

describe('resizeIfNotExist', () => {
  const srcPath = path.resolve('assets/full', 'fjord.jpg');
  const outPath = path.resolve('assets/thumb', 'resized_123x456_fjord.jpg');

  afterAll(async () => {
    // Clean up the created file after tests
    try {
      await fs.unlink(outPath);
    } catch (err) {
      // File might not exist, ignore error
    }
  });

  it('creates a resized file', async () => {
    const resultPath = await resizeIfNotExist(
      srcPath,
      path.resolve('assets/thumb'),
      123,
      456,
    );
    expect(resultPath).toContain('resized_123x456_fjord.jpg');
    await expectAsync(fs.access(resultPath)).toBeResolved();
  });
});
