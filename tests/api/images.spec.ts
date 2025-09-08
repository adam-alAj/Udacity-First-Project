import request from 'supertest';
import app from '../../src/app';

describe('GET /api/images', () => {
  it('returns 400 when file name is missing', async () => {
    const res = await request(app).get('/api/images?width=200&height=200');
    expect(res.status).toBe(400);
    expect(res.body.error).toContain('filename is required');
  });

  it('returns 400 when dimensions are invalid', async () => {
    const res = await request(app).get('/api/images?filename=fjord&width=abc&height=0');
    expect(res.status).toBe(400);
  });
  it('returns 200 and an image for valid request', async () => {
    const res = await request(app).get('/api/images?filename=fjord&width=200&height=200');
    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch('/image/');
  });
});
