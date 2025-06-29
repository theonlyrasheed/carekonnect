import { useZoom } from "@zoom/react-native-videosdk";
import { StyleSheet, View } from "react-native";
import React from "react";
import MaterialCommunityIcons from "@expo/vector-icons/build/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Colors } from "@/constants/Colors";
import { requestCameraAndAudioPermission } from "@/libs/permission";
import ZoomChatScreen from "@/components/molecules/Zoom/ZoomChatScreen";

export const ZoomActions = ({ onLeaveSession, setShowChat }) => {
  const [isAudioMuted, setIsAudioMuted] = React.useState(false);
  const [isVideoMuted, setIsVideoMuted] = React.useState(false);
  const [isSpeaker, setIsSpeaker] = React.useState(true);
  const zoom = useZoom();
  const onPressAudio = async () => {
    const mySelf = await zoom.session.getMySelf();
    const muted = await mySelf.audioStatus.isMuted();
    setIsAudioMuted(!muted);
    muted
      ? await zoom.audioHelper.unmuteAudio(mySelf.userId)
      : await zoom.audioHelper.muteAudio(mySelf.userId);
  };

  const onPressVideo = async () => {
    const mySelf = await zoom.session.getMySelf();
    const videoOn = await mySelf.videoStatus.isOn();
    setIsVideoMuted(Boolean(videoOn));
    videoOn
      ? await zoom.videoHelper.stopVideo()
      : await zoom.videoHelper.startVideo();
  };
  const onPressSpeaker = async () => {
    await zoom.audioHelper.setSpeaker(!isSpeaker);
    setIsSpeaker(!isSpeaker);
  };
  React.useEffect(() => {
    (async () => {
      await requestCameraAndAudioPermission();

      const mySelf = await zoom.session.getMySelf();
      const muted = await mySelf.audioStatus.isMuted();
      const videoOn = await mySelf.videoStatus.isOn();
      const isSpeaker = await zoom.audioHelper.getSpeakerStatus();
      setIsAudioMuted(muted);
      setIsVideoMuted(!videoOn);
      setIsSpeaker(!!isSpeaker);
      console.log({ muted, isSpeaker, videoOn });
    })();
  }, []);

  return (
    <View style={styles.buttonHolder}>
      <MaterialIcons
        onPress={onPressAudio}
        name={isAudioMuted ? "mic-off" : "mic"}
        size={24}
        color={Colors.OTHERS.WHITE}
        style={styles.button}
      />
      <MaterialCommunityIcons
        onPress={onPressVideo}
        name={isVideoMuted ? "video-off-outline" : "video-outline"}
        size={24}
        color={Colors.OTHERS.WHITE}
        style={styles.button}
      />
      <MaterialIcons
        onPress={onPressSpeaker}
        name={!isSpeaker ? "headphones" : "volume-up"}
        size={24}
        color={Colors.OTHERS.WHITE}
        style={styles.button}
      />
      <MaterialIcons
        name="chat-bubble-outline"
        size={24}
        color={Colors.OTHERS.WHITE}
        style={styles.button}
        onPress={() => setShowChat(true)}
      />
      <MaterialCommunityIcons
        name="phone-hangup"
        onPress={onLeaveSession}
        size={24}
        color={Colors.OTHERS.WHITE}
        style={[styles.button, { backgroundColor: Colors.RED.SEVEN }]}
      />
    </View>
  );
};

export const styles = StyleSheet.create({
  safe: {
    width: "90%",
    alignSelf: "center",
    margin: 16,
    flex: 1,
    justifyContent: "center",
  },
  container: {
    width: "100%",
    alignSelf: "center",
    height: "100%",
    flex: 1,
    justifyContent: "center",
  },
  spacer: {
    height: 16,
    width: 8,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },
  button: {
    textAlign: "center",
    width: 50,
    height: 50,
    backgroundColor: Colors.OTHERS.SUGAR_PINE,
    flexDirection: "row",
    borderRadius: 33,
    paddingTop: 12,
  },
  buttonHolder: {
    flexDirection: "row",
    justifyContent: "center",
    paddingHorizontal: 10,
    paddingTop: 50,
    paddingBottom: 31,
    gap: 10,
    // backgroundColor: Colors.OTHERS.ALASKAN_MIST,
    backgroundColor: Colors.OTHERS.oil,
  },
  text: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: "bold",
    letterSpacing: 0.25,
    color: "white",
  },
  chat: {},
});
