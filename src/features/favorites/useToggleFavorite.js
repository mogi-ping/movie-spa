import { useQueryClient } from '@tanstack/react-query'
import { useFavoritesStore } from './favoritesStore'
export function useToggleFavorite() {
  const toggle = useFavoritesStore(state => state.toggle)
  const queryClient = useQueryClient()
  return (id) => { toggle(id); queryClient.invalidateQueries({ queryKey: ['favorites'] }) }
}
