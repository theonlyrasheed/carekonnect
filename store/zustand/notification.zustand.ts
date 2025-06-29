import { Colors } from "@/constants/Colors";
import type { Theme } from "@react-navigation/native";
import { ViewProps } from "react-native";
import { create } from "zustand";

export const useLoaderAtom = create<boolean>(() => false);
export const useLoaderInfoAtom = create<{
  ids: string[];
  show?: boolean;
  hide?: boolean;
  [key: string]: any;
} | null>(() => null);

interface StatusBarNotification {
    content: string | React.ReactNode;
    backgroundColor: StatusBarNotification['color'];
    color:  string;
    style?: ViewProps;
  }
export const useStatusBarNotificationMessage = create<StatusBarNotification | null>(() => null);
