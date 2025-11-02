import * as z from "zod";

export const publisherSchema = z.object({
    name: z.string()
    .min(1, "Fullname required")
    .max(100, "Too large name"),

    location: z.string()
    .min(1, "Location required")
    .max(100, "Too large Location"),
})