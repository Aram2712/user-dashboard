import { UsersResponse } from '@/types';

const BASE_URL = 'https://dummyjson.com';

export const userService = {
  async getUsers(limit = 10, skip = 0, search = ''): Promise<UsersResponse> {
    const url = search 
      ? `${BASE_URL}/users/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`
      : `${BASE_URL}/users?limit=${limit}&skip=${skip}`;
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch users');
    }
    return response.json();
  },

  async getUserById(id: number) {
    const response = await fetch(`${BASE_URL}/users/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch user');
    }
    return response.json();
  }
};
