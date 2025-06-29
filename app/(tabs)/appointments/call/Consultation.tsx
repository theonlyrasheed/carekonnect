import { IUser } from "@/interfaces/user-account";
import {
  EventType,
  useZoom,
  VideoAspect,
  ZoomVideoSdkUser,
  ZoomView,
} from "@zoom/react-native-videosdk";
import React, { useState, useRef, useEffect } from "react";
import {
  Dimensions,
  EmitterSubscription,
  StyleSheet,
  Text,
  View,
  ScrollView,
  PanResponder,
  Animated,
  TouchableOpacity,
} from "react-native";
import { ZoomActions } from "@/components/molecules/Zoom/Actions";
import EmptyFallback from "@/components/global/EmptyFallback";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Colors } from "@/constants/Colors";
import { requestCameraAndAudioPermission } from "@/libs/permission";
import ZoomChatScreen from "@/components/molecules/Zoom/ZoomChatScreen";

interface ConsultationProps {
  sessionId: string;
  signature: string;
  user: IUser;
}

const { height, width } = Dimensions.get("window");

export default function Consultation({
  sessionId,
  signature,
  user: patient,
  ...props
}: ConsultationProps) {
  const bottomTabBarHeight = useBottomTabBarHeight();
  const zoom = useZoom();
  const [users, setUsersInSession] = useState<ZoomVideoSdkUser[]>([]);
  const [currentUser, setCurrentUser] = useState<ZoomVideoSdkUser | null>(null);
  const [isInSession, setIsInSession] = useState(false);
  const [videoDimensions, setVideoDimensions] = useState<{
    [key: string]: { width: number; height: number };
  }>({});
  const [showChat, setShowChat] = React.useState(false);
  const [videoStates, setVideoStates] = useState<{ [key: string]: boolean }>(
    {},
  );
  const listeners = useRef<EmitterSubscription[]>([]);

  // Draggable position for current user video (starts at bottom right)
  const pan = useRef(
    new Animated.ValueXY({
      x: width - 222, // Start from right (screen width - video width - margin)
      y: height - (300 + bottomTabBarHeight), // Start from bottom (above controls)
    }),
  ).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: () => {
        pan.extractOffset();
      },
    }),
  ).current;

  const join = async () => {
    const token = signature;

    const videoDimensionChange = zoom.addListener(
      EventType.onVideoDimensionChange,
      (data: { userId: string; width: number; height: number }) => {
        setVideoDimensions((prev) => ({
          ...prev,
          [data.userId]: { width: data.width, height: data.height },
        }));
      },
    );
    listeners.current.push(videoDimensionChange);

    const videoStatusChange = zoom.addListener(
      EventType.onUserVideoStatusChanged,
      (data: { userId: string; status: "ON" | "OFF" }) => {
        console.log({ data });
        setVideoStates((prev) => ({
          ...prev,
          [data.userId]: data.status === "ON",
        }));
      },
    );
    listeners.current.push(videoStatusChange);

    const sessionJoin = zoom.addListener(EventType.onSessionJoin, async () => {
      const mySelf = new ZoomVideoSdkUser(await zoom.session.getMySelf());
      setCurrentUser(mySelf);
      const remoteUsers = await zoom.session.getRemoteUsers();
      setUsersInSession([mySelf, ...remoteUsers]);
      setIsInSession(true);

      // Initialize video states
      const states: { [key: string]: boolean } = {};
      states[mySelf.userId] = true;
      remoteUsers.forEach((user) => (states[user.userId] = true));
      setVideoStates(states);
    });
    listeners.current.push(sessionJoin);

    const userJoin = zoom.addListener(EventType.onUserJoin, async (event) => {
      const { remoteUsers } = event;
      const mySelf = await zoom.session.getMySelf();
      setCurrentUser(mySelf);
      const remote = remoteUsers.map((user) => new ZoomVideoSdkUser(user));
      setUsersInSession([mySelf, ...remote]);

      // Set initial video state for new user
      setVideoStates((prev) => ({
        ...prev,
        [remoteUsers[0].userId]: true,
      }));
    });
    listeners.current.push(userJoin);

    const handlerStateChangeEvent = async () => {
      const remoteUsers = await zoom.session.getRemoteUsers();
      const mySelf = await zoom.session.getMySelf();
      const remote = remoteUsers.map((user) => {
        return new ZoomVideoSdkUser(user);
      });
      console.log(remote, await zoom.session.getRemoteUsers());
      setUsersInSession([mySelf, ...remote]);
    };
    const userLeave = zoom.addListener(
      EventType.onUserLeave,
      handlerStateChangeEvent,
    );
    const videoChange = zoom.addListener(
      EventType.onUserVideoStatusChanged,
      handlerStateChangeEvent,
    );
    const audioChange = zoom.addListener(
      EventType.onUserAudioStatusChanged,
      handlerStateChangeEvent,
    );

    listeners.current.push(userLeave);
    listeners.current.push(videoChange);
    listeners.current.push(audioChange);

    const sessionLeave = zoom.addListener(
      EventType.onSessionLeave,
      (reason: any) => {
        console.log("Leave reason: " + JSON.stringify(reason));
      },
    );
    listeners.current.push(sessionLeave);

    try {
      await requestCameraAndAudioPermission();
      const cpp = await zoom
        .joinSession({
          sessionName: sessionId,
          userName: (patient.fullName || patient?.user?.fullName) + "",
          sessionIdleTimeoutMins: 10,
          token: token,
          audioOptions: {
            connect: true,
            mute: true,
            autoAdjustSpeakerVolume: false,
          },
          videoOptions: { localVideoOn: true },
        })
        .catch((e) => {
          console.log(e, "kl");
        });
      console.log(cpp, await zoom.session.getMySelf());
      await zoom.videoHelper.startVideo();
      await zoom.audioHelper.startAudio();
    } catch (error) {
      console.log(error);
    }
  };

  const leaveSession = () => {
    zoom.leaveSession(false);
    setIsInSession(false);
    listeners.current.forEach((listener) => listener.remove());
    listeners.current = [];
  };

  useEffect(() => {
    join();
    return () => {
      leaveSession();
    };
  }, []);

  const renderUserAvatar = (user: ZoomVideoSdkUser) => {
    const firstName = user.userName?.split(" ")[0] || "";
    const firstLetter = firstName.charAt(0).toUpperCase() || "?";

    return (
      <View style={styles.avatarContainer}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{firstLetter}</Text>
        </View>
        <Text style={styles.userName}>{user.userName}</Text>
      </View>
    );
  };

  const renderRemoteUser = (user: ZoomVideoSdkUser) => {
    const dimensions = videoDimensions[user.userId] || { width: 16, height: 9 };
    const aspectRatio = dimensions.width / dimensions.height;
    const isVideoOn = videoStates[user.userId] !== false; // Default to true if not set

    console.log(user, { isVideoOn });
    return (
      <View style={[styles.remoteUserContainer, { aspectRatio }]}>
        {isVideoOn ? (
          <ZoomView
            userId={user.userId}
            videoAspect={VideoAspect.Original}
            style={styles.video}
            onVideoDimensionChange={(w, h) =>
              setVideoDimensions((prev) => ({
                ...prev,
                [user.userId]: { width: w, height: h },
              }))
            }
          />
        ) : (
          renderUserAvatar(user)
        )}
        <Text style={styles.name}>{user.userName}</Text>
      </View>
    );
  };

  const renderCurrentUser = () => {
    if (!currentUser) return null;

    const dimensions = videoDimensions[currentUser.userId] || {
      width: 16,
      height: 9,
    };
    const aspectRatio = dimensions.width / dimensions.height;
    const isVideoOn = videoStates[currentUser.userId] !== false;

    return (
      <Animated.View
        style={[
          styles.currentUserWrapper,
          {
            transform: [{ translateX: pan.x }, { translateY: pan.y }],
            aspectRatio,
          },
        ]}
        {...panResponder.panHandlers}
      >
        {isVideoOn ? (
          <ZoomView
            userId={currentUser.userId}
            videoAspect={VideoAspect.Original}
            style={styles.video}
            onVideoDimensionChange={(w, h) =>
              setVideoDimensions((prev) => ({
                ...prev,
                [currentUser.userId]: { width: w, height: h },
              }))
            }
          />
        ) : (
          renderUserAvatar(currentUser)
        )}
        <Text style={styles.name}>{currentUser.userName}</Text>
      </Animated.View>
    );
  };

  if (!isInSession) {
    return (
      <View style={{ paddingTop: 166 }}>
        <EmptyFallback
          iconName="dot-circle-o"
          title="Setting up!..."
          message="Preparing your consultation — please hold on."
        />
      </View>
    );
  }

  // When no other users, show current user fullscreen
  if (users.length <= 1) {
    return (
      <View style={styles.fullscreenContainer}>
        {currentUser && (
          <View style={styles.fullscreenVideo}>
            {videoStates[currentUser.userId] !== false ? (
              <ZoomView
                userId={currentUser.userId}
                videoAspect={VideoAspect.Original}
                style={styles.video}
              />
            ) : (
              renderUserAvatar(currentUser)
            )}
            <Text style={styles.fullscreenName}>{currentUser.userName}</Text>
          </View>
        )}
        <View style={[styles.footer, { bottom: bottomTabBarHeight }]}>
          <ZoomActions
            onLeaveSession={leaveSession}
            listeners={listeners}
            showChat={showChat}
            setShowChat={setShowChat}
          />
        </View>
        <ZoomChatScreen
          showChat={showChat}
          setShowChat={setShowChat}
          listeners={listeners}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Scrollable area for remote users */}

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {users
          .filter((user) => user.userId !== currentUser?.userId)
          .map((user) => (
            <View key={user.userId}>{renderRemoteUser(user)}</View>
          ))}
      </ScrollView>
      {/* Draggable current user video */}
      {renderCurrentUser()}
      <ZoomChatScreen
        listeners={listeners}
        showChat={showChat}
        setShowChat={setShowChat}
      />

      {/* Controls */}
      {!showChat && (
        <View style={[styles.footer, { bottom: bottomTabBarHeight }]}>
          <ZoomActions
            setShowChat={setShowChat}
            onLeaveSession={leaveSession}
            listeners={listeners}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.OTHERS.oil,
    paddingBottom: 195,
  },
  fullscreenContainer: {
    flex: 1,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
  },
  fullscreenVideo: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  fullscreenName: {
    position: "absolute",
    bottom: 80,
    left: 20,
    color: "white",
    fontSize: 24,
    backgroundColor: "rgba(0,0,0,0.7)",
    padding: 10,
    borderRadius: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 22,
    paddingBottom: 333,
  },
  remoteUserContainer: {
    width: "100%",
    backgroundColor: "black",
    marginBottom: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  video: {
    flex: 1,
    width: "100%",
  },
  name: {
    position: "absolute",
    bottom: 8,
    left: 8,
    color: "white",
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 4,
    borderRadius: 4,
  },
  currentUserWrapper: {
    position: "absolute",
    width: "25%",
    height: undefined,
    minHeight: 200,
    minWidth: 200,
    zIndex: 100,
    borderRadius: 8,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 5,
    backgroundColor: "black",
  },
  footer: {
    position: "absolute",
    bottom: 10,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  avatarContainer: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#333",
  },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#555",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 36,
    color: "white",
    fontWeight: "bold",
  },
  userName: {
    marginTop: 10,
    fontSize: 16,
    color: "white",
    textAlign: "center",
  },
});
