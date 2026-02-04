import { CreateMovieReq, MovieIdReq, UpdateMovieReq } from "../schemas/movie.schema";

// @repo/schemas/movie.schema
import { PrismaClient } from "../generated/prisma/client";

export class MovieService {
    private prisma: PrismaClient;

    constructor(prisma: PrismaClient) {
        this.prisma = prisma;
    }

    async getMovies() {
        const result = await this.prisma.movie.findMany();
        if(result.length === 0) throw { status: 404, message: 'Movies not found!' };
        
        return result;
    }

    async getMovie(id: MovieIdReq) {
        const result = await this.prisma.movie.findUnique({
            where: {
                id: id
            }
        });
        if(!result) throw { status: 404, message: `Movie with id ${id} not found!` };
        
        return result;
    }

    async addMovie(movie: CreateMovieReq) {
        const findGenre = await this.prisma.genre.findUnique({
            where: {
                name: movie.genre
            }
        });
        if(!findGenre) throw { status: 404, message: `Genre doesn't exist` };
        const genreId = findGenre.id;

        const { genre, ...movieData } = movie;
        
        const result = await this.prisma.movie.create({
            data: { ...movieData, genreId }
        });
        if(!result) throw { status: 500, message: `Movie wasn't added` };

        return result;
    }

    async updateMovie(id: MovieIdReq, movie: UpdateMovieReq) {
        let genreId: number | undefined;
        
        if (movie.genre) {
            const findGenre = await this.prisma.genre.findUnique({
                where: { 
                    name: movie.genre 
                },
            });
            if (!findGenre) throw { status: 404, message: `Genre doesn't exist` };
            
            genreId = findGenre.id;
        }

        const { genre, ...movieData } = movie;

        const result = await this.prisma.movie.update({
            where: { id },
            data: {
                ...movieData,
                ...(genreId ? { genreId } : {}),
            },
        }).catch(err => {
            throw { status: 404, message: `Movie with id ${id} not found!` }
        });
        
        return result;
    }

    async deleteMovie(id: MovieIdReq) {
        const result = await this.prisma.movie.delete({
            where: {
                id
            }
        }).catch(err => {
            throw { status: 404, message: `Movie with id ${id} not found!` }
        });

        return { message: `Movie with id ${id} deleted successfully` };
    }
}


