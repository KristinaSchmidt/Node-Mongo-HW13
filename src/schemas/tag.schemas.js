import * as z from "zod";

export const TagSchema = z.object({
    name: z.string()
    .min(1, "Name required")
    .max(100, "Too large name"),
})