import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
export const useAuthStore = create(persist((set) => ({
  isAuth: false,
  username: '',
  login: (username) => set({ isAuth: true, username }),
  logout: () => set({ isAuth: false, username: '' })
}), { name: 'kinoteka-auth', storage: createJSONStorage(() => localStorage) }))
