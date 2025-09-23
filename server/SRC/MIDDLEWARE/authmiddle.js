// MIDDLEWARE/authmiddle.js
import jwt from "jsonwebtoken";
import UserModel from "../MODELS/usermodel.js";


const protect = async (req, res, next) => {
  try {
 const token = req.cookies.accessToken;
        console.log("Token from cookie: middleware me hai", token);
    if (!token) return res.status(401).json({ message: "Not authenticated" });

    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    const user = await UserModel.findById(decoded.id).select("-password -refreshtoken");

    if (!user) return res.status(401).json({ message: "User not found" });

    req.user = user; // attach user to request
    next();
  } catch (err) {
    console.error("Auth error:", err);
    res.status(401).json({ message: "Not authorized" });
  }
};

export default protect;
