import { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import BottomTabNavigator from "./navigation/BottomTabNavigator";
import {SafeAreaProvider } from "react-native-safe-area-context";
import FavouriteContextProvider from "./store/context/favourite-meal-context";

export default function App() {
  const [textListItem, setTextListItem] = useState([]);
  const [itemCount, setItemCount] = useState(0);

  function addItemHandler(itemName) {
    const newItem = {
      id: Date.now().toString(),
      name: itemName,
    };
    setTextListItem((currentItems) => [...currentItems, newItem]);
    setItemCount(textListItem.length);
  }

  function onDeleteItemHandler(id) {
    setTextListItem((currentItems) =>
      currentItems.filter((item) => item.id !== id),
    );
    setItemCount(textListItem.length);
  }

  return (
    <SafeAreaProvider>
      <FavouriteContextProvider>
      <NavigationContainer>
        <BottomTabNavigator
          textListItem={textListItem}
          onAddItem={addItemHandler}
          onDeleteItem={onDeleteItemHandler}
        />
      </NavigationContainer>
      </FavouriteContextProvider>
    </SafeAreaProvider>
  );
}
