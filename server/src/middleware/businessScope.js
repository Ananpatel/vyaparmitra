// DEVELOPMENT ONLY: a fixed tenant scope so you can test the starter.
// Production: derive businessId from a verified login/JWT, never from request body.
export function businessScope(req,res,next){req.businessId=process.env.DEFAULT_BUSINESS_ID||'demo-business';next();}
