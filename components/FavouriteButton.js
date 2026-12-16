import { Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../constants/colors";

export default function FavouriteButton({
  isFavourite,
  onPress,
  size = 28,
  floating = false,
  style,
}) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={
        isFavourite ? "Remove from favourites" : "Add to favourites"
      }
      style={({ pressed }) => [
        floating ? styles.floating : styles.inline,
        pressed && styles.pressed,
        style,
      ]}
    >
      <Ionicons
        name={isFavourite ? "star" : "star-outline"}
        size={size}
        color={floating ? Colors.white : Colors.primary}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  floating: {
    position: "absolute",
    bottom: 25,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
  },
  inline: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.92)",
    justifyContent: "center",
    alignItems: "center",
  },
  pressed: { opacity: 0.7, transform: [{ scale: 0.95 }] },
});
