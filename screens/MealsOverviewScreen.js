import { View, Text, StyleSheet } from "react-native";

export default function MealOverviewScreen({ route }) {
  const { categoryId, categoryTitle } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{categoryTitle}</Text>

      <Text style={styles.subtitle}>
        Category ID: {categoryId}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
  },

  subtitle: {
    marginTop: 10,
    fontSize: 16,
  },
});