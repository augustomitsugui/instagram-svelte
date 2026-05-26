import { RANDOM_USERS } from './urls';
import type { UserList } from '../models/user.model';

export async function getUsers(): Promise<UserList> {
    const response = await fetch(RANDOM_USERS);

    const data = await response.json();

    return data.results.map((user: any) => ({
        name: user.name.first,
        username: user.login.username,
        avatar: user.picture.large
    }));
}