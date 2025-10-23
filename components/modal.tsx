import { useRouter, usePathname } from "expo-router";
import { Modal, View, Text, StyleSheet } from "react-native";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import { useModal } from "@/hooks/useModal";
import { UserSessionManager } from "@/utils/userSession";
import Sizes from "@/constants/Sizes";

interface ConfirmationModalProps {
  visible?: boolean;
  onClose?: () => void;
  title?: string;
  message?: string;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { modalVisible, hideModal, modalTitle, modalMessage } = useModal();
  const [currentLanguage, setCurrentLanguage] = useState<
    "indonesia" | "english"
  >("indonesia");

  useEffect(() => {
    const getCurrentLanguage = async () => {
      const session = await UserSessionManager.getUserSession();
      if (session) {
        setCurrentLanguage(session.currentLanguage);
      }
    };

    if (modalVisible) {
      getCurrentLanguage();
    }
  }, [modalVisible]);

  async function handleExit() {
    try {
      hideModal();

      // Tentukan route berdasarkan bahasa dan posisi saat ini
      const isInIndonesiaSection =
        pathname.startsWith("/indonesia")
      const isInEnglishSection =
        pathname.startsWith("/english")
      const isAtIndonesiaHome =
        pathname === "/indonesia";
      const isAtEnglishHome =
        pathname === "/english";
      const isAtMainHome = pathname === "/" || pathname === "";

      if (isAtMainHome) {
        // Jika sudah di home utama, tetap di home
        router.replace("/language" as any);
      } else if (isAtIndonesiaHome || isAtEnglishHome) {
        // Jika sudah di home bahasa, kembali ke menu awal
        router.replace("/language" as any);
      } else if (currentLanguage === "indonesia" && isInIndonesiaSection) {
        // Jika di bagian Indonesia tapi bukan di home Indonesia, ke home Indonesia
        router.replace("/indonesia" as any);
      } else if (currentLanguage === "english" && isInEnglishSection) {
        // Jika di bagian English tapi bukan di home English, ke home English
        router.replace("/english" as any);
      } else {
        // Default: kembali ke menu awal
        router.replace("/language" as any);
      }
    } catch (error) {
      hideModal();
      router.replace("/language" as any);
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
    minHeight: 40,
  },
  cancelButton: {
    backgroundColor: Colors.Yellow,
  },
  confirmButton: {
    backgroundColor: Colors.Red,
  },
});

export default ConfirmationModal;
