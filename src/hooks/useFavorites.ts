import { useCallback, useContext } from "react";
import { AuthContext } from "../context/AuthContext/AuthContext";
import { addFavorite, getFavorites, removeFavorite } from "../services/favoritesService";
import type { FavoriteItem, FavoriteType } from "../utils/favorites";
import { useSavedData } from "./useSavedData";

const NO_FAVORITES: FavoriteItem[] = [];

export const useFavorites = () => {
  const { user } = useContext(AuthContext);
  const userId = user?.id;
  const load = useCallback(() => getFavorites(userId ?? ""), [userId]);
  const { status, value, reload, save, saveFailed } = useSavedData(userId ?? null, load);
  const favorites = value ?? NO_FAVORITES;

  const isFavorite = (itemId: string, itemType: FavoriteType) =>
    favorites.some(favorite => favorite.id === itemId && favorite.type === itemType);

  const toggleFavorite = async (item: FavoriteItem) => {
    if (!userId) return;
    const saved = isFavorite(item.id, item.type);
    const others = (items: FavoriteItem[]) => items.filter(other => other.id !== item.id || other.type !== item.type);
    await save({
      field: `${item.type}|${item.id}`,
      value: !saved,
      previous: saved,
      apply: (items, favorite) => favorite ? [item, ...others(items)] : others(items),
      save: favorite => favorite ? addFavorite(userId, item) : removeFavorite(userId, item.id, item.type),
    });
  };

  return {
    favorites,
    isLoadingFavorites: status === "loading",
    favoritesFailed: status === "error",
    reloadFavorites: reload,
    favoriteSaveFailed: saveFailed,
    isFavorite,
    toggleFavorite,
  };
};
