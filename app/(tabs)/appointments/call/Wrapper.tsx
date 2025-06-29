import { ZoomVideoSdkProvider } from "@zoom/react-native-videosdk";
import Consultation from "./Consultation";
import React from "react";
import { ThemedText } from "@/components/atoms/ThemedText";
export default function VideoConsultation({ appointment, user }) {
  // const Consultation = React.lazy(() => import("./Consultation"));
  return (
    <ZoomVideoSdkProvider
      config={{
        domain: "zoom.us",
        enableLog: true,
      }}
    >
      <Consultation {...appointment} user={user} />
    </ZoomVideoSdkProvider>
  );
}
