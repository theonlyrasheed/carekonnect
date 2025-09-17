import {
  EventType,
  useZoom,
  VideoAspect,
  ZoomVideoSdkUser,
  ZoomView,
} from "@zoom/react-native-videosdk";
import { useNavigation } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Animated,
  Dimensions,
  PanResponder,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { ZoomActions } from "@/components/molecules/Zoom/Actions";
import ZoomChatScreen from "@/components/molecules/Zoom/ZoomChatScreen";
import { Colors } from "@/constants/Colors";
import { IUser } from "@/interfaces/user-account";
import { requestCameraAndAudioPermission } from "@/libs/permission";

interface ZoomConsultationProps {
  sessionId: string;
  signature: string;
  topic: string;
  user: IUser;
  onBack?: () => void;
}

const { height, width } = Dimensions.get("window");

const ZoomConsultation: React.FC<ZoomConsultationProps> = ({
  sessionId,
  signature,
  topic,
  user,
  onBack,
}) => {
  const navigation = useNavigation();
  const zoom = useZoom();

  const [users, setUsersInSession] = useState<ZoomVideoSdkUser[]>([]);
  const [currentUser, setCurrentUser] = useState<ZoomVideoSdkUser | null>(null);
  const [isInSession, setIsInSession] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showChat, setShowChat] = useState(false);
  const [videoStates, setVideoStates] = useState<{ [key: string]: boolean }>(
    {}
  );
  const [connectionError, setConnectionError] = useState<string | null>(null);
  const [hasJoined, setHasJoined] = useState(false);

  const listeners = useRef<any[]>([]);

  // Draggable position for current user video (starts at bottom right)
  const pan = useRef(
    new Animated.ValueXY({
      x: width - 222,
      y: height - 300, // Removed bottomTabBarHeight dependency
    })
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
    })
  ).current;

  const handleClose = useCallback(() => {
    if (onBack) {
      onBack();
    } else if (navigation && typeof navigation.goBack === "function") {
      navigation.goBack();
    }
  }, [onBack, navigation]);

  const handleCancel = useCallback(() => {
    Alert.alert(
      "Leave Consultation",
      "Are you sure you want to leave the consultation?",
      [
        {
          text: "Stay",
          style: "cancel",
        },
        {
          text: "Leave",
          style: "destructive",
          onPress: handleClose,
        },
      ]
    );
  }, [handleClose]);

  const leaveSession = useCallback(() => {
    try {
      zoom.leaveSession(false);
      setIsInSession(false);
      listeners.current.forEach((listener) => {
        if (listener && typeof listener.remove === "function") {
          listener.remove();
        }
      });
      listeners.current = [];
    } catch (error) {
      console.log("Error leaving session:", error);
    }
  }, [zoom]);

  const join = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      setConnectionError(null);

      // Request permissions first - following official documentation
      await requestCameraAndAudioPermission();

      const token = signature;

      // Set up event listeners following official documentation patterns
      const videoStatusChange = zoom.addListener(
        EventType.onUserVideoStatusChanged,
        (data: { userId: string; status: "ON" | "OFF" }) => {
          console.log("Video status changed:", data);
          setVideoStates((prev) => ({
            ...prev,
            [data.userId]: data.status === "ON",
          }));
        }
      );
      listeners.current.push(videoStatusChange);

      const sessionJoin = zoom.addListener(
        EventType.onSessionJoin,
        async () => {
          console.log("Session joined successfully");
          try {
            const mySelf = new ZoomVideoSdkUser(await zoom.session.getMySelf());
            setCurrentUser(mySelf);
            const remoteUsers = await zoom.session.getRemoteUsers();
            setUsersInSession([mySelf, ...remoteUsers]);
            setIsInSession(true);
            setHasJoined(true);
            setConnectionError(null);

            // Initialize video states
            const states: { [key: string]: boolean } = {};
            states[mySelf.userId] = true;
            remoteUsers.forEach((user: any) => (states[user.userId] = true));
            setVideoStates(states);
          } catch (error) {
            console.log("Error in session join:", error);
            setConnectionError("Failed to join session");
          }
        }
      );
      listeners.current.push(sessionJoin);

      const userJoin = zoom.addListener(EventType.onUserJoin, async (event) => {
        console.log("User joined:", event);
        try {
          const { remoteUsers } = event;
          const mySelf = await zoom.session.getMySelf();
          setCurrentUser(mySelf);
          const remote = remoteUsers.map(
            (user: any) => new ZoomVideoSdkUser(user)
          );
          setUsersInSession([mySelf, ...remote]);

          // Set initial video state for new user
          setVideoStates((prev) => ({
            ...prev,
            [remoteUsers[0].userId]: true,
          }));
        } catch (error) {
          console.log("Error in user join:", error);
        }
      });
      listeners.current.push(userJoin);

      const userLeave = zoom.addListener(EventType.onUserLeave, async () => {
        console.log("User left");
        try {
          const remoteUsers = await zoom.session.getRemoteUsers();
          const mySelf = await zoom.session.getMySelf();
          const remote = remoteUsers.map(
            (user: any) => new ZoomVideoSdkUser(user)
          );
          setUsersInSession([mySelf, ...remote]);
        } catch (error) {
          console.log("Error in user leave:", error);
        }
      });
      listeners.current.push(userLeave);

      const sessionLeave = zoom.addListener(
        EventType.onSessionLeave,
        (reason: any) => {
          console.log("Session left, reason:", reason);
          Alert.alert("Consultation Ended", "The consultation has been ended.");
          handleClose();
        }
      );
      listeners.current.push(sessionLeave);

      // Join the session following official documentation
      const joinResult = await zoom.joinSession({
        sessionName: sessionId,
        userName: user.fullName || user.firstName || user.lastName || "Patient",
        sessionIdleTimeoutMins: 10,
        token: token,
        audioOptions: {
          connect: true,
          mute: true,
          autoAdjustSpeakerVolume: false,
        },
        videoOptions: { localVideoOn: true },
      });

      console.log("Join result:", joinResult);

      // Start video and audio following official documentation
      await zoom.videoHelper.startVideo();
      await zoom.audioHelper.startAudio();
    } catch (error) {
      console.log("Error joining session:", error);
      setError(
        error instanceof Error ? error.message : "Failed to join consultation"
      );
      setConnectionError("Failed to connect to consultation");
    } finally {
      setIsLoading(false);
    }
  }, [sessionId, signature, user, zoom]);

  useEffect(() => {
    join();
    return () => {
      leaveSession();
    };
  }, [join, leaveSession]);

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
    const isVideoOn = videoStates[user.userId] !== false;

    return (
      <View style={styles.remoteUserContainer}>
        {isVideoOn ? (
          <ZoomView
            userId={user.userId}
            videoAspect={VideoAspect.Original}
            style={styles.video}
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

    const isVideoOn = videoStates[currentUser.userId] !== false;

    return (
      <Animated.View
        style={[
          styles.currentUserWrapper,
          {
            transform: [{ translateX: pan.x }, { translateY: pan.y }],
          },
        ]}
        {...panResponder.panHandlers}
      >
        {isVideoOn ? (
          <ZoomView
            userId={currentUser.userId}
            videoAspect={VideoAspect.Original}
            style={styles.video}
          />
        ) : (
          renderUserAvatar(currentUser)
        )}
        <Text style={styles.name}>{currentUser.userName}</Text>
      </Animated.View>
    );
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size='large' color='#007AFF' />
          <Text style={styles.loadingText}>Initializing Consultation...</Text>
          <Text style={styles.loadingSubText}>
            Please wait while we connect you to your doctor.
          </Text>
        </View>
      </View>
    );
  }

  if (error || !isInSession) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorText}>
            {error || "Failed to load consultation interface"}
          </Text>
          <Text style={styles.errorSubText}>
            Please make sure you have a stable internet connection.
          </Text>
          <TouchableOpacity style={styles.retryButton} onPress={join}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.backButton} onPress={handleClose}>
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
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
        <View style={[styles.footer, { bottom: 10 }]}>
          <ZoomActions
            onLeaveSession={leaveSession}
            setShowChat={setShowChat}
          />
        </View>
        <ZoomChatScreen
          showChat={showChat}
          setShowChat={setShowChat}
          // listeners={listeners}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerBackButton}
          onPress={handleCancel}
        >
          <Text style={styles.headerBackButtonText}>← Leave</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Consultation</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Connection Error Overlay */}
      {connectionError && (
        <View style={styles.errorOverlay}>
          <View style={styles.errorContent}>
            <Text style={styles.errorOverlayIcon}>⚠️</Text>
            <Text style={styles.errorOverlayTitle}>Connection Failed</Text>
            <Text style={styles.errorOverlayText}>{connectionError}</Text>
            <View style={styles.errorOverlayActions}>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={handleClose}
              >
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.retryOverlayButton}
                onPress={join}
              >
                <Text style={styles.retryOverlayButtonText}>Try Again</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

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

      {/* Chat */}
      <ZoomChatScreen
        showChat={showChat}
        setShowChat={setShowChat}
        // listeners={listeners}
      />

      {/* Controls */}
      {!showChat && (
        <View style={[styles.footer, { bottom: 10 }]}>
          <ZoomActions
            setShowChat={setShowChat}
            onLeaveSession={leaveSession}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
  },
  headerBackButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  headerBackButtonText: {
    color: "#007AFF",
    fontSize: 16,
    fontWeight: "600",
  },
  headerTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
  headerSpacer: {
    width: 60,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  loadingText: {
    color: "white",
    fontSize: 18,
    textAlign: "center",
    marginTop: 16,
    fontWeight: "600",
  },
  loadingSubText: {
    color: "white",
    fontSize: 14,
    textAlign: "center",
    marginTop: 8,
    opacity: 0.7,
    lineHeight: 20,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  errorIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  errorText: {
    color: Colors.OTHERS.error,
    fontSize: 18,
    textAlign: "center",
    marginBottom: 12,
    fontWeight: "600",
  },
  errorSubText: {
    color: "white",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 8,
    opacity: 0.7,
    lineHeight: 20,
  },
  retryButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 20,
    marginBottom: 10,
  },
  retryButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  backButton: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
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
    aspectRatio: 16 / 9,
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
  errorOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  errorContent: {
    backgroundColor: "rgba(0, 0, 0, 0.9)",
    padding: 24,
    borderRadius: 12,
    alignItems: "center",
    maxWidth: 300,
  },
  errorOverlayIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  errorOverlayTitle: {
    color: Colors.OTHERS.error,
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  errorOverlayText: {
    color: "white",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 16,
    opacity: 0.8,
  },
  errorOverlayActions: {
    flexDirection: "row",
    gap: 12,
  },
  closeButton: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  closeButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "500",
  },
  retryOverlayButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  retryOverlayButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
});

export default ZoomConsultation;
