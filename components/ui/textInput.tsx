import React, { forwardRef } from "react";
import { TextInput, TextInputProps, StyleSheet } from "react-native";

import Sizes from "@/constants/Sizes";

const TextInputComponent = forwardRef<TextInput, TextInputProps>(
  ({ style, ...props }, ref) => {
    return <TextInput ref={ref} style={[styles.input, style]} {...props} />;
  }
);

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

export default TextInputComponent;
