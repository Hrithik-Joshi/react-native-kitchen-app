import { createNativeStackNavigator } from "@react-navigation/native-stack";

import CategoriesScreen from "../screens/CategoriesScreen";
import MealsOverviewScreen from "../screens/MealsOverviewScreen";
import MealsDetailScreen from "../screens/MealsDetailScreen";

const Stack = createNativeStackNavigator();

export default function CategoriesStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: "#351401",
        },
        headerTintColor: "white",
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Stack.Screen
        name="Categories"
        component={CategoriesScreen}
        options={{
          title: "All Categories",
        }}
      />

      <Stack.Screen
        name="MealOverview"
        component={MealsOverviewScreen}
        options={({ route }) => ({
          title: route.params.categoryTitle,
        })}
      />
      <Stack.Screen
        name="MealDetail"
        component={MealsDetailScreen}
        options={({ route }) => ({
          title: route.params.mealTitle,
        })}
      />
    </Stack.Navigator>
  );
}