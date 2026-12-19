import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
export const useFavoritesStore = create(persist((set, get) => ({
  ids: [],
  toggle: (id) => set(state => ({ ids: state.ids.includes(String(id)) ? state.ids.filter(item => item !== String(id)) : [...state.ids, String(id)] })),
  has: (id) => get().ids.includes(String(id)),
  clear: () => set({ ids: [] })
}), { name: 'kinoteka-favorites', storage: createJSONStorage(() => localStorage) }))
