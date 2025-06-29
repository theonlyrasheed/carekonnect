import Toast, { ToastOptions as RNToastOptions } from "react-native-root-toast";
import { ViewProps } from "react-native";
import { useStatusBarNotificationMessage } from "@/store/zustand/notification.zustand";
import { trackError } from "@/services/mixpanel";
import { Colors } from "@/constants/Colors";

interface ToastOptions extends RNToastOptions {
  style?: ViewProps;
}

interface ErrorTypes {
  name?: string;
  properties?: any;
}

const defaultOption: ToastOptions = {
  shadow: true,
  animation: true,
  duration: 5000,
  backgroundColor: Colors.BROWN.BASE,
  textStyle: {
    minHeight: "auto",
    minWidth: "auto",
  },
};
const minHeight = (msg: string) => (msg.length % 30) + 30;
const reset = (option: ToastOptions = {})=> 
  setTimeout(() => {
    useStatusBarNotificationMessage.setState(null);
  }, option.duration || 10000);
export const toast = {
  error: (
    msg: string,
    option: ToastOptions = {},
    errorObject?: ErrorTypes,
  ) => {
    const message = msg?.split('(Param')[0] || msg
    useStatusBarNotificationMessage.setState({
      content: message,
      style: option.style,
      backgroundColor:  Colors.RED.SEVEN,
      color: Colors.OTHERS.WHITE
    });

    reset( option);

    if (!errorObject) return;

    trackError(errorObject?.name || "error", {
      message,
      ...errorObject,
    });
  },

  success: (message: string, option: ToastOptions = {}) => {
    useStatusBarNotificationMessage.setState({
      content: message,
      backgroundColor: Colors.GREEN.SEVEN,
      color: Colors.OTHERS.WHITE,
      style: option.style,
    });
    reset( option);
  },
  info: (message: string, option: ToastOptions = {}) => {
    useStatusBarNotificationMessage.setState({
      content: message,
      backgroundColor: Colors.OTHERS.GREAT_JOY,
      color: Colors.OTHERS.DARK_CHARCOAL,
      style: option.style,
    });
    reset( option);
  },

  warn: (message: string, option: ToastOptions = {}) => {
    useStatusBarNotificationMessage.setState({
      content: message,
      backgroundColor: Colors.BROWN.SEVEN,
      color: Colors.OTHERS.WHITE,
      style: option.style,
    });
    reset( option);
  },
};

export default toast;
