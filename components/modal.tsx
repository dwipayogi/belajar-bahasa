import { useRouter } from "expo-router";
import { Modal, View, Text, StyleSheet } from "react-native";

import { Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import { useModal } from "@/hooks/useModal";
import Sizes from "@/constants/Sizes";
import { UserSessionManager } from "@/utils/userSession";

interface ConfirmationModalProps {
  visible?: boolean;
  onClose?: () => void;
  title?: string;
  message?: string;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = () => {
  const router = useRouter();
  const { modalVisible, hideModal, modalTitle, modalMessage } = useModal();

  async function handleExit() {
    try {
      // Hapus semua data AsyncStorage
      await UserSessionManager.clearAllData();
      hideModal();
      router.push("/" as any);
    } catch (error) {
      // Tetap lanjutkan ke home meskipun ada error
      hideModal();
      router.push("/" as any);
    }
  }

  function handleCancel() {
    hideModal();
  }

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={modalVisible}
      onRequestClose={handleCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>{modalTitle}</Text>
          <Text style={styles.message}>{modalMessage}</Text>

          <View style={styles.buttonContainer}>
            <Button
              title="Tidak"
              textColor={Colors.White}
              onPress={handleCancel}
              style={[styles.button, styles.cancelButton]}
            />

            <Button
              title="Ya"
              textColor={Colors.White}
              onPress={handleExit}
              style={[styles.button, styles.confirmButton]}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    backgroundColor: Colors.White,
    borderRadius: 12,
    padding: 24,
    width: "80%",
    shadowColor: Colors.Black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: Sizes.xSmall / 1.1,
    fontFamily: "Sniglet-ExtraBold",
    textAlign: "center",
    marginBottom: 12,
    color: Colors.Black,
  },
  message: {
    fontSize: Sizes.xSmall / 1.5,
    fontFamily: "Sniglet-Regular",
    textAlign: "center",
    marginBottom: 24,
    color: Colors.Black,
    lineHeight: 22,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  button: {
    flex: 1,
  },
  cancelButton: {
    backgroundColor: Colors.Yellow,
  },
  confirmButton: {
    backgroundColor: Colors.Red,
  },
});

export default ConfirmationModal;
