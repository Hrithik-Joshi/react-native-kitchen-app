import { View, Text, FlatList, StyleSheet, Pressable } from "react-native";
import { useState } from "react";
import CommonModal from "./CommonModal";
import { Ionicons } from "@expo/vector-icons";

export default function ItemLists({ textListItem, onDeleteItem }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState(null);

  function openDeleteItemModal(item) {
    setSelectedItemId(item);
    setModalVisible(true);
  }

  function onConfirmDeleteItemModal() {
    if (selectedItemId) {
      onDeleteItem(selectedItemId.id);
    }
    onCancelDeleteItemModal();
  }

  function onCancelDeleteItemModal() {
    setModalVisible(false);
    setSelectedItemId(null);
  }
  return (
    <View style={styles.container}>
      <FlatList
        data={textListItem}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No items added yet. Start adding your favourite dishes!
          </Text>
        }
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [
              styles.listItem,
              pressed && styles.pressed,
            ]}
            onLongPress={() => openDeleteItemModal(item)}
            delayLongPress={500}
          >
            <View style={styles.listItemTextContainer}>
               <Ionicons name="fast-food" size={32} color="#F97316" />
            <Text style= {styles.listItemText} >{item.name}</Text>
            </View>
          </Pressable>
        )}
      />
      <CommonModal
        isVisible={modalVisible}
        title="Delete Item?"
        message={`Are you sure you want to delete "${selectedItemId?.name ?? ""}"?`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={onConfirmDeleteItemModal}
        onCancel={onCancelDeleteItemModal}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listItem: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#44403C",
  },
  pressed: {
    backgroundColor: "#ddd",
  },
  emptyText: {
    color: "#A8A29E",
    textAlign: "center",
    marginTop: 40,
    paddingHorizontal: 20,
  },
  listItemText:{
    color:'white',
    paddingLeft:10
  },
  listItemTextContainer:{
    flexDirection:'row',
    justifyContent:'flex-start',
    alignItems:'center'
  }
});
