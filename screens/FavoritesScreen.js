import { MEALS } from "../data/dummy-data";
import MealList from "../components/MealList";
import EmptyState from "../components/EmptyState";
import useFavourites from "../hooks/useFavourites";

export default function FavoritesScreen() {
  const { ids } = useFavourites();
  const favouriteMeals = MEALS.filter((meal) => ids.includes(meal.id));

  if (favouriteMeals.length === 0) {
    return (
      <EmptyState
        title="No favourites yet"
        message="Open any meal and tap the star to save it here."
      />
    );
  }

  return <MealList meals={favouriteMeals} />;
}
