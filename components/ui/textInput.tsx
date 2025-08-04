import { TextInput, TextInputProps, StyleSheet } from "react-native";

import Sizes from "@/constants/Sizes";

export default function TextInputComponent({
  style,
  ...props
}: TextInputProps) {
  return <TextInput style={[styles.input, style]} {...props} />;
}

const styles = StyleSheet.create({
  input: {
    paddingVertical: Sizes.fixSmall,
    paddingHorizontal: Sizes.fixMedium,
    borderWidth: 4,
    borderRadius: Sizes.fixLarge,
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-ExtraBold",
    textAlign: "center",
  },
});
