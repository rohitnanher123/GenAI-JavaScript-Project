import ai from "../config/gemini.js";

export async function generateInterviewAnswer(question, history = []) {
    const response = await ai.models.generateContent({
       model:"gemini-3.5-flash-lite",
        config: {
            systemInstruction: `
                You are a senior software engineer
                and technical interviewer.

                Explain technical concepts in simple
                language with practical examples.

                Focus on .NET, C#, SQL, APIs and
                software engineering.

                Keep answers structured and
                interview-friendly.
            `
        },
        contents: [
            ...history,
            {
                role: "user",
                parts: [{ text: question }]
            }
        ]
    });

    return response.text;
}