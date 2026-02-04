import { addMovie, deleteMovie, getMovie, getMovies, updateMovie } from "@/controllers/movie.controller";
import { createMovieSchema, movieIdSchema, updateMovieSchema } from "../schemas/movie.schema";

import express from "express"
import { validateMiddleware } from "@/middleware/validateMiddleware";

const router = express.Router();

router.get('/', getMovies);

router.get('/:id', validateMiddleware(movieIdSchema, 'params'), getMovie);

router.post('/', validateMiddleware(createMovieSchema), addMovie);

router.patch('/:id', validateMiddleware(movieIdSchema, 'params'), validateMiddleware(updateMovieSchema), updateMovie);

router.delete('/:id', validateMiddleware(movieIdSchema, 'params'), deleteMovie);

export default router;