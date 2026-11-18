import ai from "../config/gemini.js";

export async function analyzeText(text) {

    const response = await ai.models.generateContent({
        model:"gemini-3.5-flash-lite",

        config: {
            responseMimeType: "application/json",

            responseSchema: {
                type: "OBJECT",
                properties: {
                    summary: {
                        type: "STRING"
                    },
                    sentiment: {
                        type: "STRING",
                        enum: ["Positive", "Negative", "Neutral"]
                    },
                    keywords: {
                        type: "ARRAY",
                        items: {
                            type: "STRING"
                        }
                    },
                    category: {
                        type: "STRING"
                    }
                },
                required: [
                    "summary",
                    "sentiment",
                    "keywords",
                    "category"
                ]
            }
        },

        contents: `
            Analyze the following text.

            Provide:
            1. A short summary.
            2. Its sentiment.
            3. Important keywords.
            4. Its category.

            Text:
            ${text}
        `
    });

    return JSON.parse(response.text);
}