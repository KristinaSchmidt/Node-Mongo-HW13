import * as z from "zod";

export const articleSchema = z.object({
    title: z.string()
    .min(1, "Title required")
    .max(100, "Too large name"),

    content: z.string()
    .min(1, "Content required")
    .max(100000, "Too large Content"),
})