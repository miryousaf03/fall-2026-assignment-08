import { describe, it, expect } from 'vitest';
import supertest from 'supertest';
import { app } from '../src/app.js';

const request = supertest(app);

// ============================================================
// Health endpoint — example provided, do not modify
// ============================================================
describe('GET /health', () => {
  it('should return 200 OK', async () => {
    const res = await request.get('/health');
    expect(res.statusCode).toEqual(200);
  });
});

// ============================================================
// TODO: Write tests for the add endpoint
// ============================================================
describe('GET /api/v1/add', () => {
  it('should return the sum of two numbers',async()=>{
    const res=await request.get('/api/v1/add?a=10&b=5');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 15 })
  });

  it('should handle negative numbers', async() => {
    const res=await request.get('/api/v1/add?a=-10&b=-5');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -15 })
  });

  it('should return 400 if operands are missing',async()=>{
    const res=await request.get('/api/v1/add');
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({error:'Invalid operands'})
  });

  it('should return 400 if operands are not numbers',async()=>{
    const res=await request.get('/api/v1/add?a=ff&b=fs');
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error:'Invalid operands' })
  });
    it('should return 400 if operands are empty', async () => {
    const res = await request.get('/api/v1/add').query({ a: '', b: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if only a is provided', async () => {
    const res = await request.get('/api/v1/add').query({ a: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if only b is provided', async () => {
    const res = await request.get('/api/v1/add').query({ b: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should handle decimals', async () => {
    const res = await request.get('/api/v1/add').query({ a: '1.5', b: '2.5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 4 });
  });

  it('should handle zero as an operand', async () => {
    const res = await request.get('/api/v1/add').query({ a: '0', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 5 });
  });

  it('should return 400 for Infinity', async () => {
    const res = await request.get('/api/v1/add').query({ a: 'Infinity', b: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });
});

// ============================================================
// TODO: Write tests for the subtract endpoint
// ============================================================
describe('GET /api/v1/subtract', () => {
  it('should return the difference of two numbers',async()=>{
    const res=await request.get('/api/v1/subtract?a=10&b=5');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({result:5});
  });

  it('should handle negative numbers',async()=>{
    const res=await request.get('/api/v1/subtract?a=-10&b=-5');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({result:-5});
  });

  it('should return 400 if operands are missing',async()=>{
    const res=await request.get('/api/v1/subtract');
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({error:'Invalid operands'});
  });

  it('should return 400 if operands are not numbers',async()=>{
    const res=await request.get('/api/v1/subtract?a=yousaf&b=nasir');
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({error:'Invalid operands'});
  });
    it('should return 400 if operands are empty', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '', b: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if only a is provided', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if only b is provided', async () => {
    const res = await request.get('/api/v1/subtract').query({ b: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should handle decimals', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '5.5', b: '2.5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 3 });
  });

  it('should handle zero as an operand', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '0', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -5 });
  });

  it('should return 400 for Infinity', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: 'Infinity', b: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });
});

// ============================================================
// TODO: Write tests for the multiply endpoint
// ============================================================
describe('GET /api/v1/multiply', () => {
  it('should return the product of two numbers',async()=>{
    const res=await request.get('/api/v1/multiply?a=5&b=2');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({result:10});
  });

  it('should handle negative numbers',async()=>{
    const res=await request.get('/api/v1/multiply?a=-5&b=2');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({result:-10});
  });

  it('should return 400 if operands are missing',async()=>{
    const res=await request.get('/api/v1/multiply');
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({error:'Invalid operands'});
  });

  it('should return 400 if operands are not numbers',async()=>{
    const res=await request.get('/api/v1/multiply?a=yousaf&b=nasir');
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({error:'Invalid operands'});
  });
    it('should return 400 if operands are empty', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '', b: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if only a is provided', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if only b is provided', async () => {
    const res = await request.get('/api/v1/multiply').query({ b: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should handle decimals', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '1.5', b: '2' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 3 });
  });

  it('should handle zero as an operand', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '0', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 0 });
  });

  it('should return 400 for Infinity', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: 'Infinity', b: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });
});

// ============================================================
// TODO: Write tests for the divide endpoint
// ============================================================
describe('GET /api/v1/divide', () => {
  it('should return the quotient of two numbers',async()=>{
    const res=await request.get('/api/v1/divide?a=10&b=2');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({result:5});
  });

  it('should handle negative numbers',async()=>{
    const res=await request.get('/api/v1/divide?a=-10&b=2');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({result:-5});
  });

  it('should return 400 if operands are missing',async()=>{
    const res=await request.get('/api/v1/divide');
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({error:'Invalid operands'});
  });

  it('should return 400 if operands are not numbers',async()=>{
    const res=await request.get('/api/v1/divide?a=yousaf&b=nasir');
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({error:'Invalid operands'});
  });

  it('should return 400 when b is 0 (division by zero)',async()=>{
    const res=await request.get('/api/v1/divide?a=10&b=0');
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({error:'Division by zero'});
  });
    it('should return 400 if operands are empty', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '', b: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if only a is provided', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if only b is provided', async () => {
    const res = await request.get('/api/v1/divide').query({ b: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should handle decimals', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '7.5', b: '2.5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 3 });
  });

  it('should return 0 when a is 0', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '0', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 0 });
  });

  it('should return 400 for 0 divided by 0', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '0', b: '0' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Division by zero' });
  });

  it('should return 400 for Infinity', async () => {
    const res = await request.get('/api/v1/divide').query({ a: 'Infinity', b: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });
});
