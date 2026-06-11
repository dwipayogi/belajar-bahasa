import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet, View } from "react-native";

import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

const Container = ({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: object;
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: Math.max(insets.top, Sizes.fixLarge),
          paddingBottom: Math.max(insets.bottom, Sizes.fixLarge),
          paddingLeft: Math.max(insets.left, Sizes.fixLarge),
          paddingRight: Math.max(insets.right, Sizes.fixLarge),
        },
        style
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.White,
  },
});

export default Container;
