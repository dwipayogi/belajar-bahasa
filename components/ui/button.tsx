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

const FONT_FAMILY = "Sniglet-ExtraBold";

interface ButtonProps extends TouchableOpacityProps {
  subtitle?: string;
  title: string;
  image?: string;
}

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

function Button({ title, onPress, style, ...props }: ButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.buttonNoImage, style]}
      {...props}
    >
      <Text style={styles.text}>{title}</Text>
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
    color: Colors.White,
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
});

export { ButtonWithImage, Button };
