import * as z from "zod";

export const magazineSchema = z.object({
    title: z.string()
    .min(1, "Title required")
    .max(100, "Too large Title"),

    issueNumber: z.number()
    
})