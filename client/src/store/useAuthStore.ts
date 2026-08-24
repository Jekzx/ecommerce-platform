import { create } from 'zustand';
import { User, Role } from '../types';

interface AuthState {
  user: User;
  isAuthenticated: boolean;
  login: (email: string, role?: Role) => void;
  logout: () => void;
  switchRole: (role: Role) => void;
  toggleRole: () => void;
}

const DEFAULT_ADMIN: User = {
  id: 'usr-admin-1',
  name: 'Alexandre Silva',
  email: 'admin@nexus.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  role: 'ADMIN',
};

const DEFAULT_CUSTOMER: User = {
  id: 'usr-cust-1',
  name: 'Camila Duarte',
  email: 'camila@cliente.com',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  role: 'CUSTOMER',
};

export const useAuthStore = create<AuthState>((set, get) => {
  const savedRole = (localStorage.getItem('nexus_auth_role') as Role) || 'ADMIN';
  const initialUser = savedRole === 'ADMIN' ? DEFAULT_ADMIN : DEFAULT_CUSTOMER;

  return {
    user: initialUser,
    isAuthenticated: true,
    login: (email: string, role: Role = 'CUSTOMER') => {
      const newUser: User = role === 'ADMIN' ? DEFAULT_ADMIN : {
        ...DEFAULT_CUSTOMER,
        email: email,
        name: email.split('@')[0]
      };
      localStorage.setItem('nexus_auth_role', role);
      set({ user: newUser, isAuthenticated: true });
    },
    logout: () => {
      set({
        user: { ...DEFAULT_CUSTOMER, role: 'CUSTOMER' },
        isAuthenticated: false
      });
      localStorage.removeItem('nexus_auth_role');
    },
    switchRole: (role: Role) => {
      const updatedUser = role === 'ADMIN' ? DEFAULT_ADMIN : DEFAULT_CUSTOMER;
      localStorage.setItem('nexus_auth_role', role);
      set({ user: updatedUser });
    },
    toggleRole: () => {
      const currentRole = get().user.role;
      const nextRole: Role = currentRole === 'ADMIN' ? 'CUSTOMER' : 'ADMIN';
      get().switchRole(nextRole);
    }
  };
});
