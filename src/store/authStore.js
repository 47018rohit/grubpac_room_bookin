import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      
      login: (email, password) => {
        if (email && password && password.length >= 6) {
          const userData = { 
            email, 
            name: email.split('@')[0] 
          };
          set({ user: userData, isAuthenticated: true });
          return { success: true };
        }
        return { success: false, error: 'Invalid credentials' };
      },
      
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
