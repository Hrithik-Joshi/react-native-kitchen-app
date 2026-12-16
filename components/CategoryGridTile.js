import { Pressable, View, Text, StyleSheet, Platform } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

function CategoryGridTile({ title, color, onPressCategoryHandler }) {
  return (
    <View style={styles.categoryContainer}>
      <Pressable
        android_ripple={{ color: "rgba(255,255,255,0.3)" }}
        onPress={onPressCategoryHandler}
        style={({ pressed }) => [
          styles.categoryButton,
          pressed && Platform.OS === "ios" ? styles.categoryButtonPressed : null,
        ]}
      >
        <LinearGradient
          colors={[color, "#C2410C"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.categoryInnerContainer}
        >
          <Text style={styles.categoryText}>{title}</Text>
        </LinearGradient>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  categoryContainer: {
    flex: 1,
    margin: 10,
    height: 130,
    borderRadius: 16,
    elevation: 4,
    shadowOpacity: 0.2,
    shadowColor: "black",
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    backgroundColor: "white",
  },
  categoryButton: { flex: 1, borderRadius: 16, overflow: "hidden" },
  categoryButtonPressed: { opacity: 0.6 },
  categoryInnerContainer: {
    flex: 1,
    padding: 14,
    justifyContent: "flex-end",
  },
  categoryText: { fontWeight: "800", fontSize: 18, color: "white" },
});

export default CategoryGridTile;
