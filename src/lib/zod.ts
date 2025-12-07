import z from 'zod';

// Define the schema using correct syntax and unique keys
const bugSchema = z.object({
    description: z.string().describe("description of the bug in short and clear"),
    priority: z.enum(["High", "Medium", "Low"]), // Corrected syntax and spelling
    category: z.enum(["Ui", "Content", "Functionality"]) // Corrected key name and syntax
});

export const bugsSchema = z.object({
    bugs:z.array(bugSchema)
})

export type Bugs = z.infer<typeof bugsSchema>;