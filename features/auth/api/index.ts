import { api } from '@/lib/api/client';
import {
  LoginData,
  LoginResponse,
  LogoutResponse,
  RegisterData,
  RegisterResponse,
} from '@/features/auth/types';

export const auth = {
  login: async (data: LoginData): Promise<LoginResponse> => {
    return api.post<LoginResponse, LoginData>('/auth/login', data);
  },
  register: async (data: RegisterData): Promise<RegisterResponse> => {
    return api.post<RegisterResponse, RegisterData>('/auth/registration', data);
  },
  logout: async (): Promise<LogoutResponse> => {
    return api.post<LogoutResponse>('/auth/logout');
  },
};
