import {Router} from 'express';import {Sale,Purchase} from '../models/Transaction.js';import {businessScope} from '../middleware/businessScope.js';
const router=Router();router.use(businessScope);
for(const [path,Model] of [['sales',Sale],['purchases',Purchase]]){router.get('/'+path,async(req,res,next)=>{try{const data=await Model.find({businessId:req.businessId}).sort({createdAt:-1}).lean();res.json({ok:true,data});}catch(e){next(e)}});router.post('/'+path,async(req,res,next)=>{try{const data=await Model.create({...req.body,businessId:req.businessId});res.status(201).json({ok:true,data});}catch(e){next(e)}})}
export default router;
