import { useContext } from "react";
import { FavouriteContext } from "../store/context/favourite-meal-context";

export default function useFavourites() {
  return useContext(FavouriteContext);
}
