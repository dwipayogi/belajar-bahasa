import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet } from "react-native";

import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

const Container = ({ children, style }: { children: React.ReactNode, style?: object }) => {
  return (
    <SafeAreaView style={[styles.container, style]}>
      {children}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Sizes.fixLarge,
    backgroundColor: Colors.White,
  },
});

export default Container;
