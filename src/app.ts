import express from 'express';

export const app = express();

app.use(express.json());

// (Do not modify) Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});

// TODO: Implement the add endpoint
// - Accept two query parameters: `a` and `b`
// - Return JSON: { result: <sum of a and b> }
// - If either `a` or `b` is missing or not a valid number, return 400: { error: 'Invalid operands' }
app.get('/api/v1/add', function (req, res) {
  if(req.query.a===undefined||req.query.b===undefined){
    return res.status(400).json({
     error:"Invalid operands"
    });
  }
  if(req.query.a===''||req.query.b===''){
    return res.status(400).json({
      error:"Invalid operands"
    });
  }
  const a=Number(req.query.a);
  const b=Number(req.query.b);
  if(!Number.isFinite(a)||!Number.isFinite(b))
  {
    return res.status(400).json({
      error:"Invalid operands"
    });
  }
  const result=a+b;
  return res.status(200).json({result:a+b});
});

// TODO: Implement the subtract endpoint
// - Accept two query parameters: `a` and `b`
// - Return JSON: { result: <a minus b> }
// - If either `a` or `b` is missing or not a valid number, return 400: { error: 'Invalid operands' }
app.get('/api/v1/subtract', function (req, res) {
  if(req.query.a===undefined||req.query.b===undefined){
    return res.status(400).json({
     error:"Invalid operands"
    });
  }
  if(req.query.a===''||req.query.b===''){
    return res.status(400).json({
      error:"Invalid operands"
    });
  }
  const a=Number(req.query.a);
  const b=Number(req.query.b);
  if(!Number.isFinite(a)||!Number.isFinite(b))
  {
    return res.status(400).json({
      error:"Invalid operands"
    });
  }
  const result=a-b;
  return res.status(200).json({result:a-b});
});

// TODO: Implement the multiply endpoint
// - Accept two query parameters: `a` and `b`
// - Return JSON: { result: <product of a and b> }
// - If either `a` or `b` is missing or not a valid number, return 400: { error: 'Invalid operands' }
app.get('/api/v1/multiply', function (req, res) {
  if(req.query.a===undefined||req.query.b===undefined){
    return res.status(400).json({
     error:"Invalid operands"
    });
  }
  if(req.query.a===''||req.query.b===''){
    return res.status(400).json({
      error:"Invalid operands"
    });
  }
  const a=Number(req.query.a);
  const b=Number(req.query.b);
  if(!Number.isFinite(a)||!Number.isFinite(b))
  {
    return res.status(400).json({
      error:"Invalid operands"
    });
  }
  const result=a*b;
  return res.status(200).json({result:a*b});
});

// TODO: Implement the divide endpoint
// - Accept two query parameters: `a` and `b`
// - Return JSON: { result: <a divided by b> }
// - If either `a` or `b` is missing or not a valid number, return 400: { error: 'Invalid operands' }
// - If `b` is 0, return 400: { error: 'Division by zero' }
app.get('/api/v1/divide', function (req, res) {
  if(req.query.a===undefined||req.query.b===undefined){
   return res.status(400).json({
     error:"Invalid operands"
    });
  }
  if(req.query.a===''||req.query.b===''){
    return res.status(400).json({
      error:"Invalid operands"
    });
  }
  const a=Number(req.query.a);
  const b=Number(req.query.b);

  if(!Number.isFinite(a)||!Number.isFinite(b))
  {
   return res.status(400).json({
      error:"Invalid operands"
    });
  }
    if(b===0){
    return res.status(400).json({
      error: 'Division by zero'
    });
  }
  const result=a/b;
  return res.status(200).json({result:a/b});
});
