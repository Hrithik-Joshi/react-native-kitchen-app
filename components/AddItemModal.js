import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  TextInput,
} from "react-native";
import { useState } from "react";

export default function AddItemModal({
  isVisible,
  title,
  message,
  confirmText,
  onConfirm,
  onCancel,
}) {
  const [textInput, setTextInput] = useState("");

  function handleConfirm() {
    const enteredText = textInput.trim();

    if (!enteredText) return;

    onConfirm(enteredText);
    setTextInput("");
  }
  function handleCancel() {
    setTextInput("");
    onCancel();
  }

  return (
    <Modal visible={isVisible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <Pressable
            style={styles.closeButton}
            onPress={handleCancel}
            hitSlop={10}
          >
            <Text style={styles.closeButtonText}>✕</Text>
          </Pressable>

          <View style={styles.buttonContainer}>
            <TextInput
              style={styles.searchInputContainer}
              placeholder="Your dish name..."
              placeholderTextColor="#999"
              value={textInput}
              onChangeText={setTextInput}
            />

            <Pressable
              style={[
                styles.button,
                styles.confirmButton,
                !textInput.trim() && styles.disabledButton,
              ]}
              onPress={handleConfirm}
            >
              <Text style={styles.confirmText}>{confirmText}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContainer: {
    width: "100%",
    backgroundColor: "white",
    padding: 25,
    borderRadius: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
  },
  message: {
    fontSize: 16,
    color: "#555",
    marginBottom: 25,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
  },
  searchInputContainer: {
    borderWidth: 1,
    borderColor: "black",
    padding: 12,
    width: "80%",
    borderRadius: 5,
    flex: 1,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  cancelButton: {
    backgroundColor: "#E5E5E5",
  },
  confirmButton: {
    backgroundColor: "#D32F2F",
  },
  cancelText: {
    color: "#333",
    fontWeight: "600",
  },
  confirmText: {
    color: "white",
    fontWeight: "600",
  },
  closeButton: {
    position: "absolute",
    top: 15,
    right: 15,
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
});
