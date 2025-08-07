import { View, Text, StyleSheet, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  GestureHandlerRootView,
  PanGestureHandler,
  State,
} from "react-native-gesture-handler";
import Animated, {
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  runOnJS,
  withSpring,
} from "react-native-reanimated";

import Container from "@/components/container";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

const { width, height } = Dimensions.get("window");

export default function DragQuizPage() {
  const router = useRouter();

  const colorItems = [
    { name: "Red", color: Colors.Red },
    { name: "Blue", color: Colors.Blue },
    { name: "Green", color: Colors.Green },
    { name: "Yellow", color: Colors.Yellow },
  ];

  const [matches, setMatches] = useState<{ [key: string]: boolean }>({});
  const [draggedItem, setDraggedItem] = useState<string | null>(null);

  // Check if item is dropped in correct area
  const checkMatch = (
    draggedColor: string,
    targetName: string,
    gestureX: number,
    gestureY: number
  ) => {
    // Simple collision detection based on gesture position
    const rightSideX = width * 0.5; // Assuming right side starts at 50% of screen

    if (
      gestureX > rightSideX &&
      draggedColor.toLowerCase() === targetName.toLowerCase()
    ) {
      setMatches((prev) => ({
        ...prev,
        [targetName]: true,
      }));
      return true;
    }
    return false;
  };

  // Draggable Item Component
  const DraggableItem = ({
    item,
    index,
  }: {
    item: { name: string; color: string };
    index: number;
  }) => {
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);
    const scale = useSharedValue(1);

    const gestureHandler = useAnimatedGestureHandler({
      onStart: () => {
        scale.value = withSpring(1.1);
        runOnJS(setDraggedItem)(item.name);
      },
      onActive: (event) => {
        translateX.value = event.translationX;
        translateY.value = event.translationY;
      },
      onEnd: (event) => {
        const gestureX = event.absoluteX;
        const gestureY = event.absoluteY;

        // Check for matches with all drop targets
        let matched = false;
        colorItems.forEach((targetItem) => {
          if (checkMatch(item.name, targetItem.name, gestureX, gestureY)) {
            matched = true;
          }
        });

        if (matched) {
          // If matched, keep the item in place or animate to target
          translateX.value = withSpring(0);
          translateY.value = withSpring(0);
        } else {
          // Return to original position
          translateX.value = withSpring(0);
          translateY.value = withSpring(0);
        }

        scale.value = withSpring(1);
        runOnJS(setDraggedItem)(null);
      },
    });

    const animatedStyle = useAnimatedStyle(() => {
      return {
        transform: [
          { translateX: translateX.value },
          { translateY: translateY.value },
          { scale: scale.value },
        ],
      };
    });

    return (
      <PanGestureHandler onGestureEvent={gestureHandler}>
        <Animated.View
          style={[
            {
              width: 60,
              height: 60,
              backgroundColor: item.color,
              borderRadius: 8,
              margin: Sizes.xSmall,
              justifyContent: "center",
              alignItems: "center",
              elevation: 5,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.25,
              shadowRadius: 3.84,
            },
            animatedStyle,
          ]}
        />
      </PanGestureHandler>
    );
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Container style={styles.container}>
        <Text style={styles.title}>Drag Quiz</Text>
        <View style={styles.mainContainer}>
          {/* Drag Area - Left Side */}
          <View style={styles.dragSection}>
            <Text style={styles.dragText}>Drag items here</Text>
            <View style={styles.dragItemsContainer}>
              {colorItems.map((item, index) => (
                <DraggableItem key={index} item={item} index={index} />
              ))}
            </View>
          </View>

          {/* Drop Area - Right Side */}
          <View style={styles.dropSection}>
            <Text style={styles.dropText}>Drop items here</Text>
            <View style={styles.dropItemsContainer}>
              {colorItems.map((item, index) => (
                <View
                  key={index}
                  style={[
                    {
                      width: 60,
                      height: 60,
                      backgroundColor: matches[item.name]
                        ? item.color
                        : Colors.White,
                      borderRadius: 8,
                      margin: Sizes.xSmall,
                      justifyContent: "center",
                      alignItems: "center",
                      borderWidth: 2,
                      borderColor: Colors.Black,
                    },
                    matches[item.name] && {
                      borderColor: Colors.Green,
                      borderWidth: 3,
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: matches[item.name] ? Colors.White : Colors.Black,
                      fontWeight: "bold",
                      fontSize: 12,
                    }}
                  >
                    {item.name}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </Container>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Sizes.fixMedium,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.White,
  },
  title: {
    fontFamily: "Sniglet-ExtraBold",
    fontSize: Sizes.small,
    color: Colors.Black,
    marginBottom: Sizes.fixSmall,
  },
  mainContainer: {
    flexDirection: "row",
    flex: 1,
    width: "100%",
    justifyContent: "space-between",
  },
  dragSection: {
    flex: 1,
    marginRight: Sizes.fixSmall,
    alignItems: "center",
  },
  dropSection: {
    flex: 1,
    marginLeft: Sizes.fixSmall,
    alignItems: "center",
  },
  dragArea: {
    width: "90%",
    flexDirection: "row",
    borderRadius: Sizes.fixSmall,
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: Colors.LightBlue,
  },
  dragText: {
    fontSize: Sizes.xSmall,
    color: Colors.Black,
    marginBottom: Sizes.fixSmall,
    fontWeight: "bold",
  },
  dragItemsContainer: {
    flexWrap: "wrap",
    justifyContent: "center",
    backgroundColor: Colors.LightBlue,
  },
  dropText: {
    fontSize: Sizes.xSmall,
    color: Colors.Black,
    marginBottom: Sizes.fixSmall,
    fontWeight: "bold",
  },
  dropItemsContainer: {
    flexWrap: "wrap",
    justifyContent: "center",
    backgroundColor: Colors.Orange,
  },
});
