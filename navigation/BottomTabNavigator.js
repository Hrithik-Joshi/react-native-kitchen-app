import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import RecipesScreen from "../screens/RecipesScreen";
import ProfileStackNavigator from "./ProfileStackNavigator";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import CategoriesStackNavigator from "../navigation/CategoryStackNavigator";

const Tab = createBottomTabNavigator();

export default function BottomTabNavigator({
  textListItem,
  onAddItem,
  onDeleteItem,
}) {
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: "#F97316",
        tabBarInactiveTintColor: "#A8A29E",

        tabBarStyle: {
          backgroundColor: "#292524",
          borderTopColor: "#44403C",
          height: 65 + insets.bottom,
          paddingBottom: Math.max(insets.bottom, 8),
          paddingTop: 8,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },

        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Categories") {
            iconName = focused ? "basket" : "basket-outline";
          } else if (route.name === "Recipes") {
            iconName = focused ? "book" : "book-outline";
          } else if (route.name === "Profile") {
            iconName = focused ? "person" : "person-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home">
        {() => (
          <HomeScreen
            textListItem={textListItem}
            onAddItem={onAddItem}
            onDeleteItem={onDeleteItem}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Categories" component={CategoriesStackNavigator} />

      <Tab.Screen name="Recipes" component={RecipesScreen} />

      <Tab.Screen name="Profile" component={ProfileStackNavigator} />
    </Tab.Navigator>
  );
}
