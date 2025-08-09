import React, { createContext, useContext, useState, ReactNode } from "react";

interface ModalContextType {
  modalVisible: boolean;
  showModal: () => void;
  hideModal: () => void;
  modalTitle: string;
  modalMessage: string;
  setModalContent: (title: string, message: string) => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

interface ModalProviderProps {
  children: ReactNode;
}

export const ModalProvider: React.FC<ModalProviderProps> = ({ children }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalTitle, setModalTitle] = useState("Konfirmasi Keluar");
  const [modalMessage, setModalMessage] = useState(
    "Apakah Anda yakin ingin keluar?"
  );

  const showModal = () => setModalVisible(true);
  const hideModal = () => setModalVisible(false);

  const setModalContent = (title: string, message: string) => {
    setModalTitle(title);
    setModalMessage(message);
  };

  return (
    <ModalContext.Provider
      value={{
        modalVisible,
        showModal,
        hideModal,
        modalTitle,
        modalMessage,
        setModalContent,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = (): ModalContextType => {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
};
