import { StyleSheet, Text, View, Image, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function Header() {
  const navigation = useNavigation();
  return (
    <LinearGradient
      style={styles.headerViewContainer}
      colors={["#C2410C", "#EA580C", "#F97316"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.headerContent}>
        <View style={styles.headerImageViewContainer}>
          <Image
            style={styles.image}
            source={require("../assets/cooking_icon.png")}
          />

          <View>
            <Text style={styles.headerTextViewContainer1}>ReactKitchen</Text>
            <Text style={styles.headerTextViewContainer2}>
              Make something delicious
            </Text>
          </View>
        </View>

        <Pressable
          onPress={() => navigation.navigate("Profile")}
          style={styles.profileButton}
        >
          <Ionicons name="person-circle-outline" size={32} color="white" />
        </Pressable>
      </View>
      
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  headerViewContainer: {
    padding: 10,
  },

  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerImageViewContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  image: {
    width: 48,
    height: 48,
  },

  headerTextViewContainer1: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
  },
  headerTextViewContainer2: {
    fontSize: 13,
    color: "#FFE7D6",
  },

  profileButton: {
    padding: 5,
  },
});
