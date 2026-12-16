import { createContext, useCallback, useMemo, useState } from "react";

export const FavouriteContext = createContext({
  ids: [],
  addFavourite: (id) => {},
  removeFavourite: (id) => {},
  toggleFavourite: (id) => {},
  isFavourite: (id) => false,
});

export default function FavouriteContextProvider({ children }) {
  const [ids, setIds] = useState([]);

  const addFavourite = useCallback((id) => {
    setIds((current) => (current.includes(id) ? current : [...current, id]));
  }, []);

  const removeFavourite = useCallback((id) => {
    setIds((current) => current.filter((mealId) => mealId !== id));
  }, []);

  const toggleFavourite = useCallback((id) => {
    setIds((current) =>
      current.includes(id)
        ? current.filter((mealId) => mealId !== id)
        : [...current, id],
    );
  }, []);

  const value = useMemo(
    () => ({
      ids,
      addFavourite,
      removeFavourite,
      toggleFavourite,
      isFavourite: (id) => ids.includes(id),
    }),
    [ids, addFavourite, removeFavourite, toggleFavourite],
  );

  return (
    <FavouriteContext.Provider value={value}>
      {children}
    </FavouriteContext.Provider>
  );
}
