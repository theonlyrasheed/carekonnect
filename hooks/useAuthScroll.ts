import useAppStore from "@/store/zustand/app.zustand";
import React from "react";
import { useRef } from "react";
import { Animated, findNodeHandle, UIManager } from "react-native";

/**
 * Custom hook for managing auto-scrolling in ScrollView or FlatList.
 * @returns {Object} { scrollRef, scrollToPosition, scrollToIndex }
 */
const useAutoScroll = () => {
  const scrollRef = useRef<any>(null);
  const scroll = useAppStore((state) => state.scroll);
  const setScroll = useAppStore((state) => state.updateScroll);

  /**
   * Scrolls to a specific (x, y) position in a ScrollView.
   * @param {number} x - Horizontal position.
   * @param {number} y - Vertical position.
   * @param {boolean} animated - Whether the scroll should be animated.
   */
  const scrollToPosition = (
    x: number = 0,
    y: number = 0,
    animated: boolean = true
  ) => {
    if (scroll?.x && scroll?.y && scroll?.ref) {
      scroll?.ref.current?.scrollTo({
        x: scroll?.x,
        y: scroll?.y,
        animated: true,
      });
    } else if (scrollRef.current) {
      scrollRef.current?.scrollTo({ x, y, animated });
      setScroll({ x, y, ref: scrollRef });
    }
  };

  /**
   * Scrolls to a specific index in a FlatList.
   * @param {number} index - The index of the item to scroll to.
   * @param {boolean} animated - Whether the scroll should be animated.
   */
  const scrollToIndex = (index: number, animated: boolean = true) => {
    if (scrollRef.current && scrollRef.current?.scrollToIndex) {
      scrollRef.current?.scrollToIndex({
        index,
        animated,
        viewPosition: 0.5, // Centers the item
      });
    }
  };
  /**
   * Scrolls to a specific input field when focused.
   */
  const scrollToRef = (ref: any, offset: number = 100) => {
    if (ref?.current && scroll?.ref?.current) {
      const node = findNodeHandle(ref.current);
      if (node) {
        UIManager.measure(node, (_x, y) => {
          scroll?.ref.current?.scrollTo({
            x: 0,
            y: offset,
            animated: true,
          });
        });
      }
    }
  };

  React.useEffect(() => {
    if (scroll?.x && scroll?.y && scroll?.ref) {
      scroll?.ref.current?.scrollTo({
        x: scroll?.x,
        y: scroll?.y,
        animated: true,
      });
    }
  }, [scroll]);

  React.useEffect(() => {
    if (scrollRef.current) {
      setScroll({
        ref: scrollRef,
      });
    }
  }, [scrollRef]);

  return { scrollRef, scrollToPosition, scrollToIndex, scrollToRef };
};

export default useAutoScroll;
