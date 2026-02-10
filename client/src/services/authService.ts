import { api } from './api';
import type { AuthUser, ProfileUser } from '../types/auth';

export async function signupApi(input: { name: string; email: string; password: string }) {
  const { data } = await api.post<{ token: string; user: AuthUser }>('/api/auth/signup', input);
  return data;
}

export async function loginApi(input: { email: string; password: string }) {
  const { data } = await api.post<{ token: string; user: AuthUser }>('/api/auth/login', input);
  return data;
}

export async function getProfileApi() {
  const { data } = await api.get<{ user: ProfileUser }>('/api/users/me');
  return data.user;
}

export async function updateProfileApi(input: { name?: string; email?: string }) {
  const { data } = await api.put<{ user: ProfileUser }>('/api/users/me', input);
  return data.user;
}


