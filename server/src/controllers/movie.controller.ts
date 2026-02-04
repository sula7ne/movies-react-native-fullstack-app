import { CreateMovieReq, MovieIdParam, UpdateMovieReq } from "../schemas/movie.schema";
import { NextFunction, Request, Response } from "express"

import { MovieService } from "@/services/movie.service";
import { prisma } from "@/prisma/prisma";

const movieService = new MovieService(prisma);

export const getMovies = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const movies = await movieService.getMovies();
        
        res.status(200).json(movies);
    } catch(err) {
        next(err);
    }
};

export const getMovie = async (req: Request<MovieIdParam>, res: Response, next: NextFunction) => {
    try {
        const movie = await movieService.getMovie(req.params.id);
        
        res.status(200).json(movie);
    } catch(err) {
        next(err);
    }
};

export const addMovie = async (req: Request<{}, {}, CreateMovieReq>, res: Response, next: NextFunction) => {
    try {
        const addedTodo = await movieService.addMovie(req.body);
        
        res.status(201).json(addedTodo);
    } catch(err) {
        next(err);
    }
};

export const updateMovie = async (req: Request<MovieIdParam, {}, UpdateMovieReq>, res: Response, next: NextFunction) => {
    try {
        const updatedTodo = await movieService.updateMovie(req.params.id, req.body);
        
        res.status(200).json(updatedTodo);
    } catch(err) {
        next(err);
    }
};

export const deleteMovie = async (req: Request<MovieIdParam>, res: Response, next: NextFunction) => {
    try {
        const deletedTodo = await movieService.deleteMovie(req.params.id);

        res.status(200).json(deletedTodo);
    } catch(err) {
        next(err);
    }
};
