/**
 * User service for managing user profile and preferences
 */

import apiClient from './api';
import type { User, UserPreferences, ApiResponse } from '@/types';

/**
 * Fetch current user profile
 */
export const fetchCurrentUser = async (): Promise<User> => {
  const response = await apiClient.get<ApiResponse<User>>('/users/me');
  return response.data.data;
};

/**
 * Update user profile
 */
export const updateUserProfile = async (
  updates: Partial<Omit<User, 'id' | 'preferences'>>
): Promise<User> => {
  const response = await apiClient.patch<ApiResponse<User>>('/users/me', updates);
  return response.data.data;
};

/**
 * Update user preferences
 */
export const updateUserPreferences = async (
  preferences: Partial<UserPreferences>
): Promise<User> => {
  const response = await apiClient.patch<ApiResponse<User>>(
    '/users/me/preferences',
    preferences
  );
  return response.data.data;
};

/**
 * Login user
 */
export const loginUser = async (
  email: string,
  password: string
): Promise<{ token: string; user: User }> => {
  const response = await apiClient.post<ApiResponse<{ token: string; user: User }>>(
    '/auth/login',
    { email, password }
  );
  return response.data.data;
};

/**
 * Register new user
 */
export const registerUser = async (
  email: string,
  password: string,
  name: string
): Promise<{ token: string; user: User }> => {
  const response = await apiClient.post<ApiResponse<{ token: string; user: User }>>(
    '/auth/register',
    { email, password, name }
  );
  return response.data.data;
};

/**
 * Logout user
 */
export const logoutUser = async (): Promise<void> => {
  await apiClient.post('/auth/logout');
  localStorage.removeItem('authToken');
};
