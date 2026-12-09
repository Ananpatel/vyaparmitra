import mongoose from 'mongoose';
const options={timestamps:true,versionKey:false};
const contactSchema=new mongoose.Schema({businessId:{type:String,required:true,index:true},name:{type:String,required:true,trim:true},phone:{type:String,trim:true},email:{type:String,lowercase:true,trim:true},city:{type:String,trim:true},address:{type:String,trim:true},status:{type:String,enum:['Active','Inactive'],default:'Active'}},options);
const productSchema=new mongoose.Schema({businessId:{type:String,required:true,index:true},name:{type:String,required:true,trim:true},sku:{type:String,trim:true},category:{type:String,trim:true},price:{type:Number,min:0,default:0},stock:{type:Number,min:0,default:0},status:{type:String,enum:['Active','Inactive'],default:'Active'}},options);
contactSchema.index({businessId:1,email:1},{sparse:true});
productSchema.index({businessId:1,sku:1},{unique:true,sparse:true});
export const Customer=mongoose.model('Customer',contactSchema);
export const Supplier=mongoose.model('Supplier',contactSchema);
export const Product=mongoose.model('Product',productSchema);
