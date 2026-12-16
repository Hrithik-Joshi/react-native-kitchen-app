import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import useFavourites from "../hooks/useFavourites";

export default function ProfileScreen() {
  const navigation = useNavigation();
  const { ids } = useFavourites();

  return (
    <View style={styles.container}>
            <Pressable
        style={styles.row}
        onPress={() => navigation.navigate("Favorites")}
      >
        <View style={styles.iconContainer}>
          <Ionicons name="star" size={22} color="#F97316" />
        </View>

        <View style={styles.rowContent}>
          <Text style={styles.rowTitle}>My Favorites</Text>
          <Text style={styles.rowSubtitle}>
            {ids.length === 0
              ? "View your favourite meals"
              : `${ids.length} saved meal${ids.length === 1 ? "" : "s"}`}
          </Text>
        </View>

        <Ionicons name="chevron-forward" size={22} color="#A8A29E" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAF9",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1C1917",
    marginBottom: 24,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 16,
    borderRadius: 14,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#FFF1E6",
    justifyContent: "center",
    alignItems: "center",
  },
  rowContent: {
    flex: 1,
    marginLeft: 14,
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#292524",
  },
  rowSubtitle: {
    fontSize: 12,
    color: "#78716C",
    marginTop: 4,
  },
});
