import React, { Component, PropsWithChildren } from "react";
import { Animated, StyleSheet } from "react-native";
import { RectButton } from "react-native-gesture-handler";
import Swipeable, {
  SwipeableProps,
} from "react-native-gesture-handler/Swipeable";

interface CheckListSwapableRowProps {
  renderLeftAction: (
    progress?: Animated.AnimatedInterpolation<number>,
  ) => React.ReactNode;
  onOpen: SwipeableProps["onSwipeableOpen"];
  onClose: SwipeableProps["onSwipeableClose"];
  onLeftPress?: () => void;
}
export default class CheckListSwapableRow extends Component<
  PropsWithChildren<CheckListSwapableRowProps>
> {
  private renderLeftActions = (
    progress: Animated.AnimatedInterpolation<number>,
    dragX: Animated.AnimatedInterpolation<number>,
  ) => {
    const trans = dragX.interpolate({
      inputRange: [0, 50, 100, 101],
      outputRange: [-20, 0, 0, 1],
      extrapolate: "clamp",
    });
    return (
      <RectButton onPress={this.props.onLeftPress}>
        <Animated.View
          style={[
            {
              transform: [{ translateX: trans }],
            },
          ]}
        >
          {this.props.renderLeftAction(progress)}
        </Animated.View>
      </RectButton>
    );
  };

  private swipeableRow?: Swipeable;

  private updateRef = (ref: Swipeable) => {
    this.swipeableRow = ref;
  };
  private close = () => {
    this.swipeableRow?.close();
  };
  render() {
    const { children } = this.props;
    return (
      <Swipeable
        ref={this.updateRef}
        friction={2}
        enableTrackpadTwoFingerGesture
        leftThreshold={30}
        renderLeftActions={this.renderLeftActions}
        onSwipeableOpen={this.props.onOpen}
        onSwipeableClose={this.props.onClose}
      >
        {children}
      </Swipeable>
    );
  }
}

const styles = StyleSheet.create({
  leftAction: {
    justifyContent: "center",
  },
  actionText: {
    color: "white",
    fontSize: 16,
    backgroundColor: "transparent",
    padding: 10,
  },
});
