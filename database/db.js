const mongoose=require('mongoose');
const dotenv = require('dotenv').config();

const connectDB=()=>{
    return mongoose.connect(process.env.MONGODB_URL).then(() => console.log('MongoDB connected'))
      .catch(err => console.log(err));
}

module.exports=connectDB;