// import env from "@/env";
// import { isRunningInExpoGo } from "expo";
// import { useRootNavigationState, useNavigationContainerRef } from "expo-router";
// import { useEffect } from "react";
// import * as Sentry from "@sentry/react-native";
//
// // Construct a new integration instance. This is needed to communicate between the integration and React
// const navigationIntegration = Sentry.reactNavigationIntegration({
//   enableTimeToInitialDisplay: !isRunningInExpoGo(),
// });
// const contextIntegration = Sentry.expoContextIntegration();
// const mobileReplayIntegration = Sentry.mobileReplayIntegration({
//   maskAllImages: false,
//   maskAllText: false,
//   maskAllVectors: false,
// })
// Sentry.init({
//   dsn: env.SENTRY_DNS,
//   debug: true, // If `true`, Sentry will try to print out useful debugging information if something goes wrong with sending the event. Set it to `false` in production
//   tracesSampleRate: 1.0, // Set tracesSampleRate to 1.0 to capture 100% of transactions for tracing. Adjusting this value in production.
//   profilesSampleRate: 1.0,
//
//   integrations: [
//     // Pass integration
//     navigationIntegration,
//     contextIntegration,
//     mobileReplayIntegration
//   ],
//   enableNativeFramesTracking: !isRunningInExpoGo(), // Tracks slow and frozen frames in the application
//   _experiments: {
//     replaysOnErrorSampleRate: 1.0,
//     replaysSessionSampleRate: 0.6,
//   },
// });
//
export const useSentry = {
  // navigationIntegration,
  // contextIntegration,
};
