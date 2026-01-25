import type { ApiResponse } from "../types/api";
import type { User } from "../types/user";


export const getUsers = async (): Promise<User[]> => {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/users`);

  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }

  const json: ApiResponse<{ users: User[] }> = await res.json();

  if (!json.success) {
    throw new Error(json.message);
  }

  return json.data.users;
};