export interface IUser {
    id: number;
    username: string;
    email: string;
}

export interface ICreateUserRequest {
    username: string;
    email: string;
}

export interface IUpdateUserRequest {
    username?: string;
    email?: string;
}