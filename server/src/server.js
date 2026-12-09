import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import app from './app.js';
const PORT=process.env.PORT||5000;
mongoose.connect(process.env.MONGODB_URI||'mongodb://127.0.0.1:27017/vyaparmitra')
 .then(()=>{console.log('MongoDB connected');app.listen(PORT,()=>console.log(`API running on http://localhost:${PORT}`));})
 .catch(err=>{console.error('MongoDB connection failed:',err.message);process.exit(1);});
