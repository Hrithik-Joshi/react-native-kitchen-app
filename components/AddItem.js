import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import AddItemModal from "./AddItemModal";

export default function AddItem({ textInput, onChangedText, onAddItem }) {
  const [modalVisible, setModalVisible] = useState(false);

  function openAddItemModal() {
    setModalVisible(true);
  }

  function onConfirmAddItemModal(itemName) {
    onAddItem(itemName);
    setModalVisible(false);
  }

  function onCancelAddItemModal() {
    setModalVisible(false);
  }

  return (
    <View style={styles.addItemContainer}>
      <View>
        <Text style={styles.headerText1}>What's cooking today?</Text>
        <Text style={styles.headerText2}>
          Add your favourite ingredients or dishes.
        </Text>
      </View>
      <TouchableOpacity style={styles.addButton} onPress={openAddItemModal}>
        <Text style={styles.buttonText}>+ Add an item</Text>
      </TouchableOpacity>

      <AddItemModal
        isVisible={modalVisible}
        title="Add Item"
        message={`Enter the dish name you making today!`}
        confirmText="Add"
        onConfirm={onConfirmAddItemModal}
        onCancel={onCancelAddItemModal}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  addItemContainer: {
    padding: 20,
    height: 140,
    backgroundColor: "#292524",
  },
  headerText1: {
    fontWeight: "bold",
    color: "white",
    fontSize: 20,
  },
  headerText2: {
    color: "white",
    fontSize: 12,
  },
  addButton: {
    flex: 1,
    height: 55,
    backgroundColor: "#F97316",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    marginTop: 10,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
