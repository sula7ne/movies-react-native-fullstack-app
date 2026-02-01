import { z } from "zod";

export const GENRES = [
    "Action", "Drama", "Comedy", "Thriller", "Horror", "Sci-Fi", "Fantasy", "Romance", "Adventure", "Animation", "Documentary", 
    "Crime", "Mystery", "Family", "War", "Western"
] as const;

export const createMovieSchema = z.object({
    name: z.string().trim().min(1, "Name is required").max(250),
    description: z.string().trim().max(500),
    rating: z.coerce.number().min(1).max(10),
    country: z.string().trim().min(1).max(50),
    genre: z.enum(GENRES),
    imageUrl: z.string().trim().url("Must be a valid URL"),
    createdAt: z.preprocess(
        (arg) => (arg ? new Date(arg as string) : new Date()),
        z.date()
    ),
});

export const movieIdSchema = z.object({
    id: z.coerce.number().int(),
});

export const updateMovieSchema = z.object({
    name: z.string().trim().min(1).max(250).optional(),
    description: z.string().trim().max(500).optional(),
    rating: z.coerce.number().min(1).max(10).optional(),
    country: z.string().trim().min(1).max(50).optional(),
    genre: z.enum(GENRES).optional(),
    imageUrl: z.string().trim().url("Must be a valid URL").optional(),
    createdAt: z.preprocess(
        (arg) => (arg ? new Date(arg as string) : new Date()),
        z.date()
    ),
}).refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
});


export type CreateMovieReq = z.infer<typeof createMovieSchema>;
export type MovieIdParam = z.infer<typeof movieIdSchema>;
export type MovieIdReq = number;
export type UpdateMovieReq = z.infer<typeof updateMovieSchema>;