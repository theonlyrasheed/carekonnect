import React, { useEffect, useState } from "react";
import { AppState } from "react-native";

interface InactivityCounterProps {
  onInactivityTimeout: () => void;
  onActivityTimeout: () => void;
}

const InactivityCounter: React.FC<InactivityCounterProps> = ({
  onInactivityTimeout,
  onActivityTimeout,
}) => {
  const [isIdle, setIsIdle] = useState(false);
  const [appState, setAppState] = useState(AppState.currentState);

  const handleInactivityTimeout = (nextAppState: any) => {
    if (appState.match(/inactive|background/) && nextAppState === "active") {
      setIsIdle(true);
      onInactivityTimeout();
    } else {
      setIsIdle(false);
      onActivityTimeout();
    }
    setAppState(nextAppState);
  };
  useEffect(() => {
    const subscription = AppState.addEventListener(
      "change",
      handleInactivityTimeout,
    );

    return () => {
      handleInactivityTimeout(AppState.currentState);
      subscription.remove();
    };
  }, [appState, onInactivityTimeout]);

  // useEffect(() => {
  //   KeepAwake.activateKeepAwakeAsync(); // Keep the screen awake while the app is in the foreground
  //   return () => {
  //     KeepAwake.deactivateKeepAwake(); // Deactivate when component unmounts
  //   };
  // }, []);

  return null; // This component doesn't render any UI
};

export default InactivityCounter;
