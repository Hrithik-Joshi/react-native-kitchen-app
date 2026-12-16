import { View, Text, Pressable, Image, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import FavouriteButton from "./FavouriteButton";
import useFavourites from "../hooks/useFavourites";
import { Colors } from "../constants/colors";

export default function MealItem({
  id,
  title,
  imageUrl,
  affordability,
  complexity,
  duration,
  onPressMealHandler,
}) {
  const { isFavourite, toggleFavourite } = useFavourites();

  return (
    <View style={styles.mealItem}>
      <Pressable
        android_ripple={{ color: "#ddd" }}
        style={({ pressed }) => pressed && styles.pressed}
        onPress={onPressMealHandler}
      >
        <View>
          <Image source={{ uri: imageUrl }} style={styles.image} />
          <FavouriteButton
            style={styles.favourite}
            size={20}
            isFavourite={isFavourite(id)}
            onPress={() => toggleFavourite(id)}
          />
        </View>

        <View style={styles.detailsContainer}>
          <Text style={styles.title} numberOfLines={2}>
            {title}
          </Text>

          <View style={styles.chipContainer}>
            <View style={styles.chip}>
              <Ionicons name="time-outline" size={13} color={Colors.primaryDark} />
              <Text style={styles.chipText}>{duration} min</Text>
            </View>
            <View style={styles.chip}>
              <Ionicons name="restaurant-outline" size={13} color={Colors.primaryDark} />
              <Text style={styles.chipText}>{complexity}</Text>
            </View>
            <View style={styles.chip}>
              <Ionicons name="pricetag-outline" size={13} color={Colors.primaryDark} />
              <Text style={styles.chipText}>{affordability}</Text>
            </View>
          </View>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  mealItem: {
    margin: 10,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: Colors.white,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
  },
  pressed: { opacity: 0.85 },
  image: { width: "100%", height: 200, backgroundColor: "#E7E5E4" },
  favourite: { position: "absolute", top: 12, right: 12 },
  detailsContainer: { padding: 14 },
  title: {
    fontWeight: "800",
    fontSize: 18,
    color: Colors.text,
    marginBottom: 12,
  },
  chipContainer: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  chipText: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.primaryDark,
    textTransform: "capitalize",
  },
});
