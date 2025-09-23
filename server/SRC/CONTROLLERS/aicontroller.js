import Getresponse from "../UTILS/aiservices.js";
import ApiError from "../UTILS/ApiError.js";
import ApiResponse from "../UTILS/ApiResponse.js";
import AsyncHandler from "../UTILS/AsyncHandler.js";

const test = (req, res) => {
    console.log("chal rha he");
    res.status(200).json(new ApiResponse(200, {}, { message: "chal rha he" }));
};

const getresponse = AsyncHandler(async (req, res) => {
    const prompt = req.body.prompt; 
if (!prompt) {
    prompt="Prompt is required";
  
}
console.log("Received prompt:", prompt);

    if (!prompt) {
        throw new ApiError(400, "Prompt is required");
    }

    const response = await Getresponse(prompt);
    console.log(response)
    res.json({ response });

});

export {
    getresponse,
    test
};
