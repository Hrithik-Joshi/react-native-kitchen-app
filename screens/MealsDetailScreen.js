import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
} from "react-native";
import { MEALS } from "../data/dummy-data";
import FavouriteButton from "../components/FavouriteButton";
import useFavourites from "../hooks/useFavourites";

export default function MealsDetailScreen({ route }) {
  const { mealId } = route.params;
  const { isFavourite, toggleFavourite } = useFavourites();

  // Find the selected meal using its ID
  const selectedMeal = MEALS.find((meal) => meal.id === mealId);

  const isMealFavourite = isFavourite(mealId);

  if (!selectedMeal) {
    return (
      <View style={styles.centered}>
        <Text style={styles.notFoundText}>Meal not found!</Text>
      </View>
    );
  }

  const dietaryOptions = [
    { label: "Gluten-free", enabled: selectedMeal.isGlutenFree },
    { label: "Vegan", enabled: selectedMeal.isVegan },
    { label: "Vegetarian", enabled: selectedMeal.isVegetarian },
    { label: "Lactose-free", enabled: selectedMeal.isLactoseFree },
  ];

  return (
    <View style={styles.mainContainer}>
      <ScrollView style={styles.screen} showsVerticalScrollIndicator={false}>
        {/* Meal Image with Floating Favourite Button */}

        <Image source={{ uri: selectedMeal.imageUrl }} style={styles.image} />

        <View style={styles.contentContainer}>
          {/* Meal Title */}
          <Text style={styles.title}>{selectedMeal.title}</Text>

          {/* Meal Information */}
          <View style={styles.infoContainer}>
            <View style={styles.infoChip}>
              <Text style={styles.infoIcon}>⏱</Text>
              <Text style={styles.infoText}>{selectedMeal.duration} min</Text>
            </View>

            <View style={styles.infoChip}>
              <Text style={styles.infoIcon}>💰</Text>
              <Text style={styles.infoText}>{selectedMeal.affordability}</Text>
            </View>

            <View style={styles.infoChip}>
              <Text style={styles.infoIcon}>👨‍🍳</Text>
              <Text style={styles.infoText}>{selectedMeal.complexity}</Text>
            </View>
          </View>

          {/* Dietary Information */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Dietary Information</Text>

            <View style={styles.dietaryContainer}>
              {dietaryOptions.map((option) => (
                <View
                  key={option.label}
                  style={[
                    styles.dietaryChip,
                    !option.enabled && styles.disabledDietaryChip,
                  ]}
                >
                  <Text
                    style={[
                      styles.dietaryText,
                      !option.enabled && styles.disabledDietaryText,
                    ]}
                  >
                    {option.enabled ? "✓ " : "— "}
                    {option.label}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Ingredients */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Ingredients</Text>
            <Text style={styles.sectionSubtitle}>
              Everything you need to prepare this meal
            </Text>

            {selectedMeal.ingredients.map((ingredient, index) => (
              <View key={index} style={styles.ingredientItem}>
                <View style={styles.bullet} />
                <Text style={styles.ingredientText}>{ingredient}</Text>
              </View>
            ))}
          </View>

          {/* Cooking Steps */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Preparation</Text>
            <Text style={styles.sectionSubtitle}>
              Follow these steps to make your meal
            </Text>

            {selectedMeal.steps.map((step, index) => (
              <View key={index} style={styles.stepItem}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{index + 1}</Text>
                </View>

                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
      {/* Floating Favourite Button */}
      <FavouriteButton
        floating
        isFavourite={isMealFavourite}
        onPress={() => toggleFavourite(mealId)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: "#FAFAF9",
  },
  screen: {
    flex: 1,
    backgroundColor: "#FAFAF9",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  notFoundText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#57534E",
  },
  image: {
    width: "100%",
    height: 260,
    backgroundColor: "#E7E5E4",
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 25,
    fontWeight: "800",
    color: "#1C1917",
    marginBottom: 18,
  },
  infoContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 28,
  },
  infoChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF1E6",
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 20,
    gap: 6,
  },
  infoIcon: {
    fontSize: 13,
  },
  infoText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#C2410C",
    textTransform: "capitalize",
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#1C1917",
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: "#78716C",
    marginBottom: 16,
  },
  dietaryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 8,
  },
  dietaryChip: {
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  dietaryText: {
    color: "#166534",
    fontSize: 12,
    fontWeight: "600",
  },
  disabledDietaryChip: {
    backgroundColor: "#E7E5E4",
  },
  disabledDietaryText: {
    color: "#78716C",
  },
  ingredientItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: "#E7E5E4",
  },
  bullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#F97316",
    marginRight: 12,
  },
  ingredientText: {
    fontSize: 15,
    color: "#44403C",
    flex: 1,
  },
  stepItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 20,
    gap: 14,
  },
  stepNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#F97316",
    justifyContent: "center",
    alignItems: "center",
  },
  stepNumberText: {
    color: "white",
    fontWeight: "800",
    fontSize: 13,
  },
  stepText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 23,
    color: "#44403C",
  },
});
