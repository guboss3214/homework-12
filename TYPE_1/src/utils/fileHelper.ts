import * as fs from 'fs';
import * as path from 'path';
import { IUser } from '../interfaces/IUser';

const DATA_FILE = path.join(__dirname, '../data/users.json');


const initDataFile = (): void => {
    if (!fs.existsSync(DATA_FILE)) {
        fs.writeFileSync(DATA_FILE, JSON.stringify([]));
    }
};

export const readUsers = (): IUser[] => {
    initDataFile();
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
};

export const writeUsers = (users: IUser[]): void => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2));
};