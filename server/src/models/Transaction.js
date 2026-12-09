import mongoose from 'mongoose';
const schema=new mongoose.Schema({businessId:{type:String,required:true,index:true},reference:{type:String},partyName:{type:String},items:[{productId:{type:mongoose.Schema.Types.ObjectId,ref:'Product'},name:String,quantity:{type:Number,min:0},unitPrice:{type:Number,min:0}}],total:{type:Number,min:0,default:0},status:{type:String,default:'Recorded'},notes:String},{timestamps:true,versionKey:false});
export const Sale=mongoose.model('Sale',schema);
export const Purchase=mongoose.model('Purchase',schema);
