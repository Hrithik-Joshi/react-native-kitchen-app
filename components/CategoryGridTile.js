import { Pressable, View, Text, StyleSheet, Platform } from "react-native";

function CategoryGridTile({ title, color, onPressCategoryHandler }) {
  return (
    <View style={styles.categoryContainer}>
      <Pressable
        android_ripple={{ color: "#ccc" }}
        onPress={onPressCategoryHandler}
        style={({ pressed }) => [
          styles.categoryButton,
          { backgroundColor: color },
          pressed && Platform.OS === "ios"
            ? styles.categoryButtonPressed
            : null,
        ]}
      >
        <View style={styles.categoryInnerContainer}>
          <Text style={styles.categoryText}>{title}</Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  categoryContainer: {
    flex: 1,
    margin: 10,
    height: 150,
    borderRadius: 8,
    elevation: 4,
    shadowOpacity: 0.25,
    shadowColor: "black",
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    backgroundColor: "white",
  },

  categoryButton: {
    flex: 1,
    borderRadius: 8,
    overflow: "hidden",
  },

  categoryButtonPressed: {
    opacity: 0.5,
  },

  categoryInnerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  categoryText: {
    fontWeight: "bold",
    fontSize: 18,
  },
});

export default CategoryGridTile;
