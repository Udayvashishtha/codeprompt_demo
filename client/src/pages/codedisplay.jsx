import { useState } from "react";
import "prismjs/themes/prism-tomorrow.min.css";
import Editor from "react-simple-code-editor";
import prism from "prismjs";
import Markdown from "react-markdown";
import "highlight.js/styles/atom-one-dark.css";
import axios from "axios";

import AiCodeReviewerBanner from '../pages/header.jsx';
import '../pages/codedisplay.css';

export default function Codedisplay() {
  const [review, setReview] = useState("");
  const [code, setCode] = useState("");

  function handleFileUpload(e) {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setCode(e.target.result);
      reader.readAsText(file);
    }
  }

  async function btn() {
    try {
      const response = await axios.post(
        "http://localhost:9000/ai/aicode", // POST route
        { code },                          // request body
        { withCredentials: true }          // send cookies
      );

      const extractedData = response.data.response;
      console.log("Review response:", extractedData);
      setReview(extractedData);

    } catch (error) {
      console.error("Axios Error:", error.response?.data || error.message);
    }
  }
async function saveReviewToDB() {
  try {
   const email = localStorage.getItem("userEmail"); // get logged-in email
    if (!email) {
      alert("Email not found! Please login again.");
      return;
    }

    if (!review) {
      alert("Please enter a review first!");
      return;
    }

    const response = await axios.post(
      "http://localhost:9000/ai/savereview",
      { review, email},          // send both review and userId
      { withCredentials: true }    // send cookies
    );

    alert(response.data.message);

  } catch (error) {
    console.error(
      "Save review error:",
      error.response?.data || error.message
    );
  }
}




  return (
    <div className="ma" style={{backgroundColor:"#1e1e1e"}}>
      <AiCodeReviewerBanner />
      <div className="code">
        <div className="left">
          <input
            type="file"
            accept=".js,.py,.cpp,.cs,.ts,.json,.java"
            onChange={handleFileUpload}
          />
          <div className="leftcode">
            <Editor
              value={code}
              onValueChange={(code) => setCode(code)}
              highlight={(code) =>
                prism.highlight(code, prism.languages.javascript, "javascript")
              }
            />
          </div>
          <button type="button" onClick={btn} className="btn">
            Review Code
          </button>
          <button type="button" onClick={saveReviewToDB} className="btn">
  Save to Archive
</button>


        </div>
        <div className="right">
          <Markdown>{review}</Markdown>
        </div>
      </div>
    </div>
  );
}
