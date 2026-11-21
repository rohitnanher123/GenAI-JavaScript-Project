import { z } from "zod";

export function registerHealthcareTool(server) {

    server.registerTool(
        "healthcare_information",
        {
            description: "Retrieve general educational information about diabetes and hypertension",

            inputSchema: {
                topic: z.enum([
                    "diabetes",
                    "hypertension"
                ])
            }
        },

        async ({ topic }) => {

            const healthcareData = {
                diabetes: `
Type 2 Diabetes:

- A condition that affects how the body regulates blood glucose.
- Common symptoms include increased thirst, frequent urination, fatigue and blurred vision.
- Management may include healthy eating, physical activity and prescribed medication.
                `,

                hypertension: `
Hypertension:

- A condition involving persistently elevated blood pressure.
- Risk factors include high sodium intake, inactivity and family history.
- Management may include blood pressure monitoring, reduced sodium intake, physical activity and prescribed medication.
                `
            };

            return {
                content: [
                    {
                        type: "text",
                        text: healthcareData[topic]
                    }
                ]
            };
        }
    );
}