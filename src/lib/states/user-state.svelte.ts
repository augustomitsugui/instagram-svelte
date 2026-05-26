import { getUsers } from '../api/user.service';
import type { UserList } from '../models/user.model';

class UserState {
    users = $state<UserList>([]);

    async loadUsers() {
        this.users = await getUsers();
    }
}

export const userState = new UserState();