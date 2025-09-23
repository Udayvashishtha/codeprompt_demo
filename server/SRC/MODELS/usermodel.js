import  jwt  from "jsonwebtoken";
import mongoose from "mongoose"; 
import bcrypt from "bcryptjs";

const { Schema } = mongoose;       

const userSchema = new Schema({
    username: String,
    email: {
        type: String,
        unique: true
    },
    password: String,
    review: [
    {
      text: String,
      createdAt: { type: Date, default: Date.now }
    }
  ],
});



userSchema.pre("save",async function (next) {
    
    if(!this.isModified("password")) return next();

    this.password= await bcrypt.hash(this.password, 10)
    next()

})

userSchema.methods.ispasswordcorrect= async function (password) {
    
    return await bcrypt.compare(password,this.password);
}


userSchema.methods.generateaccesstoken= function(){
    return jwt.sign({
        _id:this._id,
        email:this.email,
        username:this.username
    },
  
    process.env.ACCESS_TOKEN_SECRET,
    {
        expiresIn:process.env.ACCESS_TOKEN_EXPIRY
    }
)
}

userSchema.methods.generaterefreshtoken= function(){
    return jwt.sign({
        _id:this._id,
        
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
        expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
    }
)
}
const UserModel = mongoose.model('User', userSchema);  

export default UserModel;
