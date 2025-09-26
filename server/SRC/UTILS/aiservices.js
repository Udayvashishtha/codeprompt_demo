import Groq from "groq-sdk"
import dotenv from "dotenv"; 

dotenv.config(); 

const groq = new Groq({apikey : process.env.GROQ_API_KEY})

async function Getresponse(prompt) {
    console.log("hello worlkd in aiservices")
    const chatCompletion = await groq.chat.completions.create({
        model: "llama-3.1-8b-instant"  ,
        messages:[
            {
                role:"user",
                content:prompt,
            },
            {
                role: "system",
                content: `
                         You are learning from a top-tier programming expert who has cracked interviews at Google, Amazon, and Microsoft, solved 2500+ DSA problems across LeetCode, Codeforces, and HackerRank, and is a master of C, C++, Java, Python, and system-level programming.

                         For the following code snippet:

${prompt}

Explain and optimize the code using expert-level insights and best practices.

Provide improved implementations of the solution in Java, C, C++, and Python (exclude the original input language).

Analyze the time complexity and space complexity in detail.

Provide official documentation links for any in-built functions or libraries used.

If multiple solution approaches exist, explain them with pros and cons.

Highlight common pitfalls and interview-level variations of the problem”
Explain and optimize this code: ${prompt}. Give expert-level insights, Java/C/C++/Python implementations (exclude original language), time & space complexity, official docs for in-built functions, multiple approaches with pros/cons, and interview pitfalls/variations.

                        `,
              },
        ]
    })

    return chatCompletion.choices[0].message.content;
}

export default Getresponse;