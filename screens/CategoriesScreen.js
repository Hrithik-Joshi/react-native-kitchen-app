import { FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CATEGORIES } from "../data/dummy-data";
import CategoryGridTile from "../components/CategoryGridTile";
import { useNavigation } from "@react-navigation/native";

export default function CategoriesScreen() {
  const navigation = useNavigation();

  function renderCategoriesItem({ item }) {
    function onPressCategoryHandler() {
      navigation.navigate("MealOverview", {
        categoryId: item.id,
        categoryTitle: item.title,
      });
    }

    return <CategoryGridTile title={item.title} color={item.color} onPressCategoryHandler={onPressCategoryHandler} />;
  }
  return (
    // <SafeAreaView style={styles.parentView}>

    <FlatList
      data={CATEGORIES}
      keyExtractor={(item) => item.id}
      renderItem={renderCategoriesItem}
      numColumns={2}
      contentContainerStyle={styles.gridContainer}
    />
    // </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  parentView: {
    flex: 1,
    backgroundColor: "white",
  },
  gridContainer: {
    paddingBottom: 70,
  },
});
