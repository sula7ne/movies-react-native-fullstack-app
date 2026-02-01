import { NextFunction, Request, Response } from 'express';

import { ZodTypeAny } from 'zod';

export const validateMiddleware = (schema: ZodTypeAny, target: "body" | "params" = "body") => {
  return (req: Request<any>, res: Response, next: NextFunction) => {
    const data = target === "body" ? req.body : req.params;
    const result = schema.safeParse(data);

    if (!result.success) {
      return res.status(400).json({
        message: "Validation error",
        errors: result.error,
      });
    }

    // перезаписываем оригинальные данные числом, а не объектом
    if (target === "body") req.body = result.data;
    else req.params = result.data;

    next();
  };
};