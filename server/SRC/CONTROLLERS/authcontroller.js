import ApiResponse from "../UTILS/ApiResponse.js";
import Asynchandler from "../UTILS/AsyncHandler.js";
import ApiError from "../UTILS/ApiError.js";
import UserModel from "../MODELS/usermodel.js";
import Getresponse from "../UTILS/aiservices.js";
import jwt from "jsonwebtoken";
import ai from "../UTILS/aiservices.js";
const test = (req, res) => {
  
  res.status(200).json(new ApiResponse(200, {}, { message: "chal rha he" }));
};
   
const register=Asynchandler(async (req, res) => {

    
    const {username, email,password}=req.body;



    
    if ([password, email, username].some((field) => !field || field.trim() === "")) {
        return res.status(400).json({ message: "All fields are required!" });
      }

      


    let existuser = await UserModel.findOne({
        $or: [{ username }, { email }],
      });

      if (existuser) {
        return res.status(409).json({ message: "User already exists!" });
      }

     
      const user = await UserModel.create({ username, email, password });

      const createuser = await UserModel.findById(user._id).select("-password");

    if (!createuser) {
      return res.status(500).json({ message: "Something went wrong. Please try again!" });
    }



    return res.status(200).json({ status: "success", data: createuser });

})
  
const login = Asynchandler(async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required!" });
    }

    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password!" });
    }

    const isMatch = await user.ispasswordcorrect(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password!" });
    }

    // Generate tokens
    const accessToken = user.generateaccesstoken();
    const refreshToken = user.generaterefreshtoken();

    // Save refresh token in DB
    user.refreshToken = refreshToken;
    await user.save();

    // Set cookies
    res.cookie("accessToken", accessToken, {
      httpOnly: true,      // cannot be accessed by JS
      secure: false,        // set true if using https
      sameSite: "Strict",  // CSRF protection
      maxAge: 15 * 60 * 1000, 
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // Send response
    return res.status(200).json({
      status: "success",
      data: {
        user: { id: user._id, username: user.username, email: user.email },
      },
      message: "Login successful!",
    });

  } catch (error) {
    console.error("Login Error:", error); 
    return res.status(500).json({ message: "Internal Server Error" });
  }
});


const getresponse = Asynchandler(async (req, res) => {
  const prompt = req.body.code; 
  console.log("Received prompt:", prompt);


 
  if (!prompt) {
      throw new ApiError(400, "Prompt is required");
  }

  const response = await Getresponse(prompt);
  
  res.json({ response });

});

// CONTROLLERS/authcontrolle

const profile = async (req, res) => {
  try {
    const token = req.cookies.accessToken;
    if (!token) return res.status(401).json({ message: " nhi ja saktak bhai Not authenticated" });

    let decoded;
    try {
      decoded = jwt.verify(token,process.env.ACCESS_TOKEN_SECRET);
      console.log("Decoded token: ho gy hai", decoded);
    } catch {
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    const user = await UserModel.findById(decoded._id).select("-password -refreshtoken");
    if (!user) return res.status(401).json({ message: "User not found" });

    res.status(200).json({ data: { user: { id: user._id, username: user.username, email: user.email } } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};




export {
  register,
  login,
  getresponse,
  test,
  profile
};