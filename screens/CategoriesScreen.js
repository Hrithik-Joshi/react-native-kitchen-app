import { FlatList, StyleSheet } from "react-native";
import { CATEGORIES } from "../data/dummy-data";
import CategoryGridTile from "../components/CategoryGridTile";
import { useNavigation } from "@react-navigation/native";
import { Colors } from "../constants/colors";

export default function CategoriesScreen() {
  const navigation = useNavigation();

  function renderCategoriesItem({ item }) {
    return (
      <CategoryGridTile
        title={item.title}
        color={item.color}
        onPressCategoryHandler={() =>
          navigation.navigate("MealOverview", {
            categoryId: item.id,
            categoryTitle: item.title,
          })
        }
      />
    );
  }

  return (
    <FlatList
      style={styles.list}
      data={CATEGORIES}
      keyExtractor={(item) => item.id}
      renderItem={renderCategoriesItem}
      numColumns={2}
      contentContainerStyle={styles.gridContainer}
    />
  );
}

const styles = StyleSheet.create({
  list: { flex: 1, backgroundColor: Colors.background },
  gridContainer: { padding: 6, paddingBottom: 24 },
});
