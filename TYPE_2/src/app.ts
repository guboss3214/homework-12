import 'reflect-metadata';
import { createExpressServer } from 'routing-controllers';
import { UserController } from './controllers/UserController';
import { ErrorHandler } from './middlewares/ErrorHandler';

export const app = createExpressServer({
    controllers: [UserController],
    middlewares: [ErrorHandler],
    defaultErrorHandler: false,
    routePrefix: '',
    classTransformer: true,
    validation: true
});