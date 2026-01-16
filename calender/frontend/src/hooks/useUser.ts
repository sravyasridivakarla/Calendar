/**
 * Custom hook for managing user authentication and profile
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { User, UserPreferences } from '@/types';
import {
  fetchCurrentUser,
  updateUserProfile,
  updateUserPreferences,
  loginUser,
  registerUser,
  logoutUser,
} from '@/services/userService';

/**
 * Query keys for user data
 */
export const userKeys = {
  all: ['user'] as const,
  current: () => [...userKeys.all, 'current'] as const,
};

/**
 * Hook to fetch current user
 */
export const useCurrentUser = () => {
  return useQuery({
    queryKey: userKeys.current(),
    queryFn: fetchCurrentUser,
    staleTime: 1000 * 60 * 10, // 10 minutes
    retry: false,
  });
};

/**
 * Hook to update user profile
 */
export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (updates: Partial<Omit<User, 'id' | 'preferences'>>) =>
      updateUserProfile(updates),
    onSuccess: (data) => {
      queryClient.setQueryData(userKeys.current(), data);
    },
  });
};

/**
 * Hook to update user preferences
 */
export const useUpdatePreferences = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (preferences: Partial<UserPreferences>) =>
      updateUserPreferences(preferences),
    onSuccess: (data) => {
      queryClient.setQueryData(userKeys.current(), data);
    },
  });
};

/**
 * Hook to handle user login
 */
export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      loginUser(email, password),
    onSuccess: (data) => {
      localStorage.setItem('authToken', data.token);
      queryClient.setQueryData(userKeys.current(), data.user);
    },
  });
};

/**
 * Hook to handle user registration
 */
export const useRegister = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      email,
      password,
      name,
    }: {
      email: string;
      password: string;
      name: string;
    }) => registerUser(email, password, name),
    onSuccess: (data) => {
      localStorage.setItem('authToken', data.token);
      queryClient.setQueryData(userKeys.current(), data.user);
    },
  });
};

/**
 * Hook to handle user logout
 */
export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logoutUser,
    onSuccess: () => {
      queryClient.clear();
      window.location.href = '/login';
    },
  });
};
