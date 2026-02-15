import { Request, Response } from 'express';
import { UserService } from '../services/userService';
import { ICreateUserRequest, IUpdateUserRequest } from '../interfaces/IUser';

const userService = new UserService();

export class UserController {
    
    getAuthor(req: Request, res: Response): void {
        res.json({ author: 'Me' });
    }
    
    getAllUsers(req: Request, res: Response): void {
        try {
            const users = userService.getAllUsers();
            res.json(users);
        } catch (error) {
            res.status(500).json({ error: `Error reading users data: ${error}` });
        }
    }
    
    createUser(req: Request<{}, {}, ICreateUserRequest>, res: Response): void {
        try {
            const userData = req.body;
            const newUser = userService.createUser(userData);
            res.status(201).json(newUser);
        } catch (error) {
            res.status(500).json({ error: 'Error creating user' });
        }
    }
    
    updateUser(req: Request<{ id: string }, {}, IUpdateUserRequest>, res: Response): void {
        try {
            const userId = parseInt(req.params.id);
            const updateData = req.body;
            
            const updatedUser = userService.updateUser(userId, updateData);
            
            if (!updatedUser) {
                res.status(404).json({ error: 'User not found' });
                return;
            }
            
            res.json(updatedUser);
        } catch (error) {
            res.status(500).json({ error: 'Error updating user' });
        }
    }
    
    deleteUser(req: Request<{ id: string }>, res: Response): void {
        try {
            const userId = parseInt(req.params.id);
            
            const deletedUser = userService.deleteUser(userId);
            
            if (!deletedUser) {
                res.status(404).json({ error: 'User not found' });
                return;
            }
            
            res.json({ message: 'User deleted successfully', user: deletedUser });
        } catch (error) {
            res.status(500).json({ error: 'Error deleting user' });
        }
    }
}