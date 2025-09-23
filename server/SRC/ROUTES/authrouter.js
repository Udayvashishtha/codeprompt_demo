import express from "express";
import { register, login , getresponse,profile } from "../CONTROLLERS/authcontroller.js";
import protect from "../MIDDLEWARE/authmiddle.js";
import ApiResponse from "../UTILS/ApiResponse.js";
import UserModel from "../MODELS/usermodel.js";

const router = express.Router();

router.get("/",(req, res) => {
    console.log("chal rha he");
    
    res.status(200).json(new ApiResponse(200, {}, { message: "chal rha he" }));
} );


router.post("/aicode", getresponse);


router.post("/register", register);
router.post("/login", login);
router.get("/profile", profile);


router.post("/savereview", async (req, res) => {
  try {
    const { review, email } = req.body;
    if (!review || !email) {
      return res.status(400).json({ message: "Review and email are required" });
    }

    const user = await UserModel.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    user.review.push({ text: review, createdAt: new Date() }); // push to array
    await user.save();

    res.status(200).json({ message: "Review saved successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
});


router.get("/reviews/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ message: "User ID is required" });

    console.log("Requested ID:", id);  // 👈 debug log

    const user = await UserModel.findById(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    console.log("User found:", user);  // 👈 debug log

    const reviews = user.review || [];  // ✅ use plural
    res.status(200).json({ reviews });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
});
// Delete all reviews of a user
router.delete("/reviews/all/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await UserModel.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.review = []; // clear all reviews
    await user.save();

    res.status(200).json({ message: "All reviews deleted successfully", reviews: user.reviews });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

router.delete("/reviews/:userId/:reviewId", async (req, res) => {
  try {
    const { userId, reviewId } = req.params;

    const user = await UserModel.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Filter out the review to delete
    user.review = user.review.filter(r => r._id.toString() !== reviewId);

    await user.save();

    res.status(200).json({ message: "Review deleted successfully", reviews: user.reviews });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

export default router;
