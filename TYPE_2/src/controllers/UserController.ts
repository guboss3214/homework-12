import { 
    Get, 
    Post, 
    Patch, 
    Delete, 
    Param, 
    Body, 
    JsonController, 
    HttpCode, 
    NotFoundError,
    BadRequestError
} from 'routing-controllers';
import { UserService } from '../services/UserService';
import { ValidateUser } from '../decorators/ValidateUser';
import { ICreateUserRequest, IUpdateUserRequest } from '../interfaces/IUser';

@JsonController()
export class UserController {
    private userService = new UserService();
    
    @Get('/')
    getAuthor() {
        return { author: 'Me' };
    }
    
    @Get('/users')
    getAllUsers() {
        try {
            return this.userService.getAllUsers();
        } catch (error) {
            throw new Error('Error reading users data');
        }
    }
    
    @Post('/users')
    @HttpCode(201)
    createUser(@Body() body: any, @ValidateUser(true) validatedBody: ICreateUserRequest) {
        try {
            return this.userService.createUser(validatedBody);
        } catch (error) {
            throw new BadRequestError('Error creating user');
        }
    }
    
    @Patch('/users/:id')
    updateUser(
        @Param('id') id: number,
        @Body() body: any,
        @ValidateUser(false) validatedBody: IUpdateUserRequest
    ) {
        try {
            if (isNaN(id)) {
                throw new BadRequestError('Invalid ID format');
            }
            
            const updatedUser = this.userService.updateUser(id, validatedBody);
            
            if (!updatedUser) {
                throw new NotFoundError('User not found');
            }
            
            return updatedUser;
        } catch (error) {
            if (error instanceof NotFoundError || error instanceof BadRequestError) {
                throw error;
            }
            throw new Error('Error updating user');
        }
    }
    
    @Delete('/users/:id')
    deleteUser(@Param('id') id: number) {
        try {
            if (isNaN(id)) {
                throw new BadRequestError('Invalid ID format');
            }
            
            const deletedUser = this.userService.deleteUser(id);
            
            if (!deletedUser) {
                throw new NotFoundError('User not found');
            }
            
            return { 
                message: 'User deleted successfully', 
                user: deletedUser 
            };
        } catch (error) {
            if (error instanceof NotFoundError || error instanceof BadRequestError) {
                throw error;
            }
            throw new Error('Error deleting user');
        }
    }
}