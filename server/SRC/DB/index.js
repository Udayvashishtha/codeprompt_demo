import mongoose from "mongoose";  


const connectdb = async ()=>{

    try{
        const moongodb=await mongoose.connect(`${process.env.mongo_url}`)
         
        console.log("✅ MongoDB Connected!");
       
   
    }catch(err){
          
        console.log(err)
        
        process.exit(1);
    }
}

export default connectdb;