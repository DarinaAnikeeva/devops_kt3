const request = require('supertest');
const app = require('./app');

describe('GET /', () => {
    it('should return DevOps Final Project', async () => {
        const response = await request(app).get('/');
        expect(response.status).toBe(200);
        expect(response.text).toBe('DevOps Final Project');
    });
});

describe('GET /health', () => {
    it('should return status ok', async () => {
        const response = await request(app).get('/health');
        expect(response.status).toBe(200);
        expect(response.body).toEqual({ status: 'ok' });
    });
});

describe('GET /metrics', () => {
    it('should return Prometheus metrics', async () => {
        const response = await request(app).get('/metrics');
        expect(response.status).toBe(200);
        expect(response.headers['content-type']).toContain('text/plain');
        expect(response.text).toContain('http_requests_total');
    });
});