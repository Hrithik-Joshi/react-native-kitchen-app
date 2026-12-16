import { createNativeStackNavigator } from "@react-navigation/native-stack";

import ProfileScreen from "../screens/ProfileScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import MealsDetailScreen from "../screens/MealsDetailScreen";
import { stackScreenOptions } from "./stackScreenOptions";

const Stack = createNativeStackNavigator();

export default function ProfileStackNavigator() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen
        name="ProfileHome"
        component={ProfileScreen}
        options={{ title: "My Profile" }}
      />
      <Stack.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{ title: "My Favourites" }}
      />
      <Stack.Screen
        name="MealDetail"
        component={MealsDetailScreen}
        options={({ route }) => ({ title: route.params.mealTitle })}
      />
    </Stack.Navigator>
  );
}
