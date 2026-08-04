import { fetchUsers } from "../api/api.js"

let users = []

export const getAllUsers = async () => {
    users = await fetchUsers();
    return users;
}


