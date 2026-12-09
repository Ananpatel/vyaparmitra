import {Router} from 'express';import {Supplier} from '../models/BusinessRecord.js';import {businessScope} from '../middleware/businessScope.js';
const router=Router();router.use(businessScope);
router.get('/',async(req,res,next)=>{try{const data=await Supplier.find({businessId:req.businessId,status:{$ne:'Deleted'}}).sort({createdAt:-1}).lean();res.json({ok:true,data});}catch(e){next(e)}});
router.post('/',async(req,res,next)=>{try{if(!req.body.name?.trim())return res.status(400).json({message:'Supplier name is required'});const data=await Supplier.create({...req.body,businessId:req.businessId});res.status(201).json({ok:true,data});}catch(e){next(e)}});
export default router;
