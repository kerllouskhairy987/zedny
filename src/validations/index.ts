import * as z from "zod";

export const createCourseSchema = z.object({
    imageUrl: z.string({ message: "Image URL is required" }).min(1, "Image URL is required"),
    title: z.string().min(3, { message: "Title must be at least 3 characters long" }).max(50, { message: "Title must be at most 50 characters long" }),
    desc: z.string().min(3, { message: "Description must be at least 3 characters long" }).max(500, { message: "Description must be at most 500 characters long" }),
    detailsUrl: z.string().min(1, "Details URL is required"),
    takeUrl: z.string().min(1, "Take URL is required"),
});