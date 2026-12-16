import { FlatList, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import MealItem from "./MealItem";
import { Colors } from "../constants/colors";

export default function MealList({ meals }) {
  const navigation = useNavigation();

  function renderMealItem({ item }) {
    return (
      <MealItem
        id={item.id}
        title={item.title}
        imageUrl={item.imageUrl}
        affordability={item.affordability}
        complexity={item.complexity}
        duration={item.duration}
        onPressMealHandler={() =>
          navigation.navigate("MealDetail", {
            mealId: item.id,
            mealTitle: item.title,
          })
        }
      />
    );
  }

  return (
    <FlatList
      style={styles.list}
      data={meals}
      keyExtractor={(item) => item.id}
      renderItem={renderMealItem}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    />
  );
}

const styles = StyleSheet.create({
  list: { flex: 1, backgroundColor: Colors.background },
  content: { padding: 8, paddingBottom: 24 },
});
