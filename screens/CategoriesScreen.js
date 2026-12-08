import { FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CATEGORIES } from "../data/dummy-data";
import CategoryGridTile from "../components/CategoryGridTile";
import Header from "../components/Header";

function renderCategoriesItem({ item }) {
  return <CategoryGridTile title={item.title} color={item.color} />;
}

export default function CategoriesScreen() {
  return (
    <SafeAreaView style={styles.parentView}>
      <Header />
      <FlatList
        data={CATEGORIES}
        keyExtractor={(item) => item.id}
        renderItem={renderCategoriesItem}
        numColumns={2}
        contentContainerStyle={styles.gridContainer}
      />
    </SafeAreaView>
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
