import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AddItem from "../components/AddItem";
import ItemLists from "../components/ItemLists";
import Header from "../components/Header";

export default function HomeScreen({ textListItem, onAddItem, onDeleteItem }) {
  return (
    <SafeAreaView style={styles.parentView} edges={["top"]}>
      <StatusBar style="light" />

      {/* Header */}
      <Header/>

      {/*Horizontal Line */}
      <View style={styles.horizontalLine} />

      {/* Seacrh Section */}
      <AddItem onAddItem={onAddItem} />

      {/* List section */}
      <View style={styles.yourItemContainer}>
        <Text style={styles.yourItemContainerText}>Your items</Text>
        <View>
          <Text style={styles.viewAllButton}>{textListItem.length} Items</Text>
        </View>
      </View>
      {/*Horizontal Line */}
      <View style={styles.horizontalLine} />
      <ItemLists textListItem={textListItem} onDeleteItem={onDeleteItem} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  parentView: {
    flex: 1,
    backgroundColor: "#1C1917",
  },

  horizontalLine: {
    height: 1,
    backgroundColor: "#E0E0E0",
    shadowColor: "#000000",
    elevation: 3, // Android shadow
  },
  yourItemContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  yourItemContainerText: {
    fontSize: 18,
    padding: 20,
    fontWeight: "bold",
    color: 'white'
  },
  viewAllButton: {
    fontSize: 14,
    padding: 20,
    fontWeight: "bold",
    color: "red",
  },
});
