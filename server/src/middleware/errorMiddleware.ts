import { NextFunction, Request, Response } from "express";

const errorMiddleware = (err: any, req: Request, res: Response, next: NextFunction) => {
    if (err?.status && err?.message) return res.status(err.status).json({ message: err.message });

    if (err instanceof Error) return res.status(500).json({ message: err.message });

    res.status(500).json({ message: "Unexpected error" });
};

export default errorMiddleware;