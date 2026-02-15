import { IUser, ICreateUserRequest, IUpdateUserRequest } from '../interfaces/IUser';
import { readUsers, writeUsers } from '../utils/fileHelper';

export class UserService {
    
    getAllUsers(): IUser[] {
        return readUsers();
    }
    
    createUser(userData: ICreateUserRequest): IUser {
        const users = readUsers();
        
        const newUser: IUser = {
            id: Date.now(),
            username: userData.username,
            email: userData.email
        };
        
        users.push(newUser);
        writeUsers(users);
        
        return newUser;
    }
    
    updateUser(id: number, updateData: IUpdateUserRequest): IUser | null {
        const users = readUsers();
        const userIndex = users.findIndex((u: IUser) => u.id === id);
        
        if (userIndex === -1) {
            return null;
        }
        
        const userToUpdate = users[userIndex]!;
        
        if (updateData.username) {
            userToUpdate.username = updateData.username;
        }
        if (updateData.email) {
            userToUpdate.email = updateData.email;
        }
        
        writeUsers(users);
        
        return userToUpdate;
    }
    
    deleteUser(id: number): IUser | null {
        const users = readUsers();
        const userIndex = users.findIndex((u: IUser) => u.id === id);
        
        if (userIndex === -1) {
            return null;
        }
        
        const deletedUser = users.splice(userIndex, 1)[0]!;
        writeUsers(users);
        
        return deletedUser;
    }
}