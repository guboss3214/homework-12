import { Middleware, ExpressErrorMiddlewareInterface } from 'routing-controllers';
import { Request, Response, NextFunction } from 'express';

@Middleware({ type: 'after' })
export class ErrorHandler implements ExpressErrorMiddlewareInterface {
    error(error: any, request: Request, response: Response, next: NextFunction) {
        if (error.errors) {
            return response.status(error.httpCode || 400).json({
                error: 'Validation failed',
                details: error.errors
            });
        }
        
        if (error.httpCode) {
            return response.status(error.httpCode).json({
                error: error.message
            });
        }
        
        console.error(error);
        return response.status(500).json({
            error: 'Internal server error'
        });
    }
}