import { createParamDecorator } from 'routing-controllers';

export interface ValidationError {
    field: string;
    message: string;
}

export function ValidateUser(createMode: boolean = true) {
    return createParamDecorator({
        required: true,
        value: action => {
            const body = action.request.body;
            const errors: ValidationError[] = [];
            
            if (createMode) {
                if (!body.username) {
                    errors.push({ field: 'username', message: 'Username is required' });
                } else if (typeof body.username !== 'string') {
                    errors.push({ field: 'username', message: 'Username must be a string' });
                }
                
                if (!body.email) {
                    errors.push({ field: 'email', message: 'Email is required' });
                } else if (typeof body.email !== 'string') {
                    errors.push({ field: 'email', message: 'Email must be a string' });
                } else if (!body.email.includes('@')) {
                    errors.push({ field: 'email', message: 'Invalid email format' });
                }
            } else {
                if (!body.username && !body.email) {
                    errors.push({ field: 'general', message: 'At least one field (username or email) is required' });
                }
                
                if (body.username && typeof body.username !== 'string') {
                    errors.push({ field: 'username', message: 'Username must be a string' });
                }
                
                if (body.email) {
                    if (typeof body.email !== 'string') {
                        errors.push({ field: 'email', message: 'Email must be a string' });
                    } else if (!body.email.includes('@')) {
                        errors.push({ field: 'email', message: 'Invalid email format' });
                    }
                }
            }
            
            if (errors.length > 0) {
                const error = new Error('Validation failed');
                (error as any).errors = errors;
                (error as any).httpCode = 400;
                throw error;
            }
            
            return body;
        }
    });
}