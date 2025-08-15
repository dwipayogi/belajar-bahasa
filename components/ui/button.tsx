import {
  View,
  TouchableOpacity,
  Text,
  TouchableOpacityProps,
  StyleSheet,
} from "react-native";
import { Image } from "expo-image";

import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { useModal } from "@/hooks/useModal";

const FONT_FAMILY = "Sniglet-ExtraBold";

interface ButtonProps extends TouchableOpacityProps {
  subtitle?: string;
  title: string;
  image?: string;
  bgColor?: string;
  textColor?: string;
}

interface ExitButtonProps extends TouchableOpacityProps {}

function ButtonWithImage({
  subtitle,
  title,
  image,
  onPress,
  style,
  ...props
}: ButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.buttonWithImage, style]}
      {...props}
    >
      <View style={styles.wrapper}>
        {subtitle && (
          <Text style={[styles.textBase, styles.subtitle]}>{subtitle}</Text>
        )}
        <Text style={[styles.textBase, styles.title]}>{title}</Text>
      </View>
      {image && <Image source={image} style={styles.image} />}
    </TouchableOpacity>
  );
}

function Button({
  title,
  bgColor,
  textColor,
  onPress,
  style,
  ...props
}: ButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.buttonNoImage, { backgroundColor: bgColor }, style]}
      {...props}
    >
      <Text style={[styles.text, { color: textColor }]}>{title}</Text>
    </TouchableOpacity>
  );
}

function ExitButton({ onPress, style, ...props }: ExitButtonProps) {
  const { showModal, setModalContent } = useModal();

  const handlePress = () => {
    setModalContent(
      "Konfirmasi Keluar",
      "Apakah Anda yakin ingin keluar dari pembelajaran?"
    );
    showModal();
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      style={[styles.exitButton, style]}
      {...props}
    >
      <Text style={styles.exitButtonText}>×</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  buttonNoImage: {
    borderRadius: Sizes.fixLarge,
    paddingVertical: Sizes.fixSmall,
    paddingHorizontal: Sizes.fixMedium,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonWithImage: {
    borderRadius: Sizes.fixLarge,
    paddingTop: Sizes.fixXSmall,
  },
  wrapper: {
    paddingHorizontal: Sizes.fixMedium,
    paddingTop: Sizes.fixSmall,
  },
  text: {
    fontFamily: FONT_FAMILY,
    fontSize: Sizes.xSmall,
  },
  textBase: {
    fontFamily: FONT_FAMILY,
    color: Colors.White,
  },
  subtitle: {
    fontSize: Sizes.xSmall,
  },
  title: {
    fontSize: Sizes.small,
  },
  image: {
    width: Sizes.large,
    height: Sizes.large,
    resizeMode: "contain",
  },
  exitButton: {
    position: "absolute",
    zIndex: 10,
    top: 50,
    right: 20,
    width: 40,
    height: 40,
    backgroundColor: Colors.White,
    borderWidth: 1,
    borderColor: Colors.Red,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  exitButtonText: {
    fontSize: 24,
    fontFamily: "Sniglet-ExtraBold",
    color: Colors.Red,
  },
});

export { ButtonWithImage, Button, ExitButton };
