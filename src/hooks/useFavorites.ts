import { STORAGE_KEYS } from '@/constants';
import { ref } from 'vue';

export function useFavorites() {
  const favorites = ref<number[]>([]);

  const loadFavorites = () => {
    const saved = localStorage.getItem(STORAGE_KEYS.FAVORITE_TODOS);
    if (saved) {
      favorites.value = JSON.parse(saved);
    }
  };

  const saveFavorites = () => {
    localStorage.setItem(STORAGE_KEYS.FAVORITE_TODOS, JSON.stringify(favorites.value));
  };

  const isFavorite = (id: number) => {
    return favorites.value.includes(id);
  };

  const toggleFavorite = (id: number) => {
    const index = favorites.value.indexOf(id);
    if (index > -1) {
      favorites.value.splice(index, 1);
    } else {
      favorites.value.push(id);
    }
    saveFavorites();
  };

  const getFavorites = () => favorites.value;

  return {
    favorites,
    isFavorite,
    toggleFavorite,
    getFavorites,
    loadFavorites,
  };
}
