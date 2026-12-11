import { View, Text, Pressable, Image, StyleSheet } from "react-native";

export default function MealItem({
  title,
  imageUrl,
  affordability,
  complexity,
  duration,
  onPressMealHandler
}) {
  return (
    <View style={styles.mealItem}>
      <Pressable onPress={onPressMealHandler}>
        <Image source={{ uri: imageUrl }} style={styles.image} />

        <View style={styles.detailsContainer}>
          <Text style={styles.title}>{title}</Text>

          <View style={styles.chipContainer}>
            <View style={styles.chip}>
              <Text style={styles.chipText}>⏱ {duration} min</Text>
            </View>

            <View style={styles.chip}>
              <Text style={styles.chipText}>{complexity}</Text>
            </View>

            <View style={styles.chip}>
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
    margin: 16,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "white",
    elevation: 4,
  },

  image: {
    width: "100%",
    height: 200,
  },

  detailsContainer: {
    padding: 12,
  },

  title: {
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 18,
    marginBottom: 12,
  },

  chipContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },

  chip: {
    backgroundColor: "#FFF1E6",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },

  chipText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#C2410C",
  },
});