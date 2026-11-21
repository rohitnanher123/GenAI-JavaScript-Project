import { z } from "zod";

export function registerUtilityTool(server) {

    server.registerTool(
        "text_analyzer",
        {
            description: "Analyze text and return its character count, word count and uppercase version",

            inputSchema: {
                text: z.string()
            }
        },

        async ({ text }) => {

            const wordCount = text.trim()
                ? text.trim().split(/\s+/).length
                : 0;

            const characterCount = text.length;

            const uppercaseText = text.toUpperCase();

            return {
                content: [
                    {
                        type: "text",
                        text: `
Text Analysis:

Word Count: ${wordCount}
Character Count: ${characterCount}
Uppercase: ${uppercaseText}
                        `
                    }
                ]
            };
        }
    );
}