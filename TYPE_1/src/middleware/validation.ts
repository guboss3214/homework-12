import { Request, Response, NextFunction } from 'express';
import { ICreateUserRequest, IUpdateUserRequest } from '../interfaces/IUser';

export const validateCreateUser = (req: Request, res: Response, next: NextFunction) => {
    const { username, email } = req.body as ICreateUserRequest;
    
    if (!username || !email) {
        return res.status(400).json({ error: 'Username and email are required' });
    }
    
    if (typeof username !== 'string' || typeof email !== 'string') {
        return res.status(400).json({ error: 'Username and email must be strings' });
    }
    
    if (!email.includes('@')) {
        return res.status(400).json({ error: 'Invalid email format' });
    }
    
    next();
};

export const validateUpdateUser = (req: Request, res: Response, next: NextFunction) => {
    const { username, email } = req.body as IUpdateUserRequest;
    
    if (!username && !email) {
        return res.status(400).json({ error: 'At least one field (username or email) is required' });
    }
    
    if (email && typeof email !== 'string') {
        return res.status(400).json({ error: 'Email must be a string' });
    }
    
    if (email && !email.includes('@')) {
        return res.status(400).json({ error: 'Invalid email format' });
    }
    
    if (username && typeof username !== 'string') {
        return res.status(400).json({ error: 'Username must be a string' });
    }
    
    next();
};

export const validateId = (req: Request, res: Response, next: NextFunction) => {
    const idParam = req.params.id;
    
    if (!idParam) {
        return res.status(400).json({ error: 'ID parameter is required' });
    }
    
    if (typeof idParam !== 'string') {
        return res.status(400).json({ error: 'ID must be a string' });
    }
    
    const id = parseInt(idParam);
    
    if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid ID format' });
    }
    
    (req as any).parsedId = id;
    
    next();
};