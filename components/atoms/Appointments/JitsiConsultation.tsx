import useToast from "@/hooks/useToast";
import React from "react";

import { Colors } from "@/constants/Colors";
import { IUser } from "@/interfaces/user-account";
import { useNavigation } from "expo-router";
import { useCallback, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useJitsiModule } from "./JitsiWrapper";

interface JitsiConsultationProps {
  sessionId: string;
  signature: string;
  topic: string;
  user: IUser;
  onBack?: () => void;
}

interface JitsiMeetingRef {
  close?: () => void;
}

// decode and validate JWT token
const decodeJWT = (token: string) => {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map(function (c) {
          return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.log("Error decoding JWT:", error);
    return null;
  }
};

const isJitsiCompatibleJWT = (token: string) => {
  const decoded = decodeJWT(token);
  if (!decoded) return false;

  // Check for required Jitsi claims:
  // - kid: Key ID claim (required for JWT validation)
  // - context: Context object (required for Jitsi authentication)
  return decoded.kid !== undefined && decoded.context !== undefined;
};

const JitsiConsultation: React.FC<JitsiConsultationProps> = ({
  sessionId,
  signature,
  topic,
  user,
  onBack,
}) => {
  console.log({ signature });
  const jitsiMeeting = useRef<JitsiMeetingRef>(null);
  const navigation = useNavigation();

  const { JitsiMeeting, isLoading, error } = useJitsiModule();
  const { showErrorToast } = useToast();

  const [connectionError, setConnectionError] = useState<string | null>(null);
  const [hasJoined, setHasJoined] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  const isValidJitsiToken = isJitsiCompatibleJWT(signature);

  const onReadyToClose = useCallback(() => {
    Alert.alert("Consultation Ended", "The consultation has been ended.");
    if (jitsiMeeting.current?.close) {
      jitsiMeeting.current.close();
    }
    handleClose();
  }, [navigation, onBack]);

  const onConferenceJoined = useCallback((event: any) => {
    console.log("Conference joined:", event);
  }, []);

  const onConferenceLeft = useCallback((event: any) => {
    console.log("Conference left:", event);
    Alert.alert("Consultation Ended", "You have left the consultation.");
    handleClose();
  }, []);

  const onConferenceWillJoin = useCallback(() => {
    console.log("Conference will join");
  }, []);

  const onParticipantJoined = useCallback((event: any) => {
    console.log("Participant joined:", event);

    if (event.isLocal) {
      console.log("Patient joined the conference");
      setHasJoined(true);
      setConnectionError(null);
    }
  }, []);

  const onParticipantLeft = useCallback((event: any) => {
    console.log("Participant left:", event);
  }, []);

  const onAudioMutedChanged = useCallback((event: any) => {
    console.log("Audio muted changed:", event);
  }, []);

  const onVideoMutedChanged = useCallback((event: any) => {
    console.log("Video muted changed:", event);
  }, []);

  const onConferenceBlurred = useCallback((event: any) => {
    console.log("Conference blurred:", event);
  }, []);

  const onConferenceFocused = useCallback((event: any) => {
    console.log("Conference focused:", event);
  }, []);

  const onEnterPictureInPicture = useCallback((event: any) => {
    console.log("Enter picture in picture:", event);
  }, []);

  const eventListeners = {
    onReadyToClose,
    onConferenceJoined,
    onConferenceLeft,
    onConferenceWillJoin,
    onParticipantJoined,
    onParticipantLeft,
    onAudioMutedChanged,
    onVideoMutedChanged,
    onConferenceBlurred,
    onConferenceFocused,
    onEnterPictureInPicture,
  };

  const handleRetry = () => {
    setConnectionError(null);
    setHasJoined(false);

    if (jitsiMeeting.current?.close) {
      jitsiMeeting.current.close();
    }

    // Force re-render of Jitsi component by updating the key after a small delay
    setTimeout(() => {
      setRetryKey((prev) => prev + 1);
    }, 100);
  };

  const handleCancel = () => {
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
  };

  const handleClose = () => {
    if (onBack) {
      onBack();
    } else if (navigation && typeof navigation.goBack === "function") {
      navigation.goBack();
    }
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

  if (error || !JitsiMeeting) {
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
          <Text style={styles.errorSubText}>
            This feature requires a physical device for better compatibility.
          </Text>
          {error && (
            <Text style={styles.errorSubText}>Error details: {error}</Text>
          )}
          <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const roomName = sessionId || `consultation-${Date.now()}`;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleCancel}>
          <Text style={styles.backButtonText}>← Leave</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Consultation</Text>
        <View style={styles.headerSpacer} />
      </View>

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
                onPress={handleClose}
              >
                <Text style={styles.retryOverlayButtonText}>Try Again</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      {/* Jitsi Meeting */}
      <View style={styles.jitsiWrapper}>
        <JitsiMeeting
          key={retryKey} // Add key to force re-render
          config={{
            // Room configuration - use sessionId for secure room
            roomName: sessionId || `consultation-${Date.now()}`,
            subject: topic,
            localSubject: topic,

            // Patient restrictions - limited permissions
            toolbarButtons: [
              "microphone", // Patient can mute/unmute
              "camera", // Patient can turn camera on/off
              "toggle-camera",
              "raise-hand",
              "chat",
              "reactions",
              "participants-pane",
              "hangup", // Patient can leave
            ],

            // Disable features that patients shouldn't have access to
            prejoinPageEnabled: false,
            startWithAudioMuted: false,
            startWithVideoMuted: false,

            // Security settings
            disableAudioLevels: true,
            disableSimulcast: true,

            // Disable moderator features for patients

            // Disable features that could be misused
            whiteboard: {
              enabled: false, // Disable whiteboard for patients
            },

            // Chat settings - patients can chat but with restrictions
            chat: {
              enabled: true,
              disablePrivateChat: true, // Disable private messaging
            },

            // Recording restrictions
            recording: {
              enabled: false, // Patients cannot record
            },

            // Screen sharing restrictions
            screensharing: {
              enabled: false, // Patients cannot share screen
            },

            // File sharing restrictions
            fileRecordingsEnabled: false,

            // Meeting controls
            hideConferenceTimer: false,

            hosts: {
              domain: "meet.jit.si",
            },

            // Hide dialogs that shouldn't appear for patients
            disableModeratorIndicator: true,
            disableRemoteMute: true,
            disabledNotifications: ["dialog.tokenAuthFailed"],

            // Whether to notify when the conference is terminated because it was destroyed.
            notifyOnConferenceDestruction: false,

            style: {
              letterSpacing: 0,
              fontSize: 14,
            },
          }}
          eventListeners={eventListeners as any}
          flags={{
            // Patient-specific flags - restrict capabilities
            "audio-mute.enabled": true,
            "video-mute.enabled": true,
            "fullscreen.enabled": true,
            "audio-only.enabled": false,
            "pip.enabled": true,
            "conference-timer.enabled": true,
            "close-captions.enabled": false,

            // Disable features that patients shouldn't have access to:
            "add-people.enabled": false,
            "breakout-rooms.enabled": false,
            "calendar.enabled": false,
            "call-integration.enabled": false,
            "car-mode.enabled": false,
            "chat.enabled": true,
            "filmstrip.enabled": true,
            "help.enabled": false,
            "invite.enabled": false,
            "invite-dial-in.enabled": false,
            "ios.recording.enabled": false,
            "ios.screensharing.enabled": false,
            "android.screensharing.enabled": false,
            "speakerstats.enabled": false,
            "kick-out.enabled": false,
            "live-streaming.enabled": false,
            "lobby-mode.enabled": false,
            "meeting-name.enabled": false,
            "meeting-password.enabled": false,
            "notifications.enabled": false,
            "overflow-menu.enabled": false,
            "participants.enabled": false,
            "prejoinpage.enabled": false,
            "raise-hand.enabled": true,
            "reactions.enabled": false,
            "recording.enabled": false,
            "replace.participant": false,
            "security-options.enabled": false,
            "server-url-change.enabled": false,
            "settings.enabled": false,
            "tile-view.enabled": true,
            "toggle-camera-button.enabled": true,
            "toolbox.alwaysVisible": false,
            "toolbox.enabled": false,
            "unsaferoomwarning.enabled": false,
            "video-share.enabled": false,
            "welcomepage.enabled": false,

            // Hide dialogs
            "wait-for-owner.enabled": false,
            "moderator.enabled": false,
            "guest-policy.enabled": false,
          }}
          ref={jitsiMeeting}
          style={styles.jitsiMeeting}
          room={roomName}
          serverURL='https://meet.jit.si/'
          {...(isValidJitsiToken && { token: signature })} // Only use token if it's properly formatted
          userInfo={{
            displayName:
              user.fullName || user.firstName || user.lastName || "Patient",
            email: user.email || "",
            // avatarURL:
            //   user.profile?.avatarUrl ||
            //   "https://avatar.iran.liara.run/public/27",
            avatarURL: "https://avatar.iran.liara.run/public/27",
          }}
        />
      </View>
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
  backButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  backButtonText: {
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
  },
  retryButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  connectingOverlay: {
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
  connectingText: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
    marginTop: 12,
    fontWeight: "500",
  },
  connectingSubText: {
    color: "white",
    fontSize: 14,
    textAlign: "center",
    marginTop: 8,
    opacity: 0.7,
  },
  errorOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.9)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  errorContent: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 16,
    padding: 32,
    alignItems: "center",
    marginHorizontal: 32,
  },
  errorOverlayIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  errorOverlayTitle: {
    color: "white",
    fontSize: 20,
    textAlign: "center",
    marginBottom: 12,
    fontWeight: "600",
  },
  errorOverlayText: {
    color: "white",
    fontSize: 14,
    textAlign: "center",
    opacity: 0.8,
    lineHeight: 20,
    marginBottom: 24,
  },
  errorOverlayActions: {
    flexDirection: "row",
    gap: 12,
  },
  closeButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  closeButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "500",
  },
  retryOverlayButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryOverlayButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
  waitingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.9)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  waitingContent: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 16,
    padding: 32,
    alignItems: "center",
    marginHorizontal: 32,
  },
  waitingText: {
    color: "white",
    fontSize: 18,
    textAlign: "center",
    marginTop: 16,
    marginBottom: 8,
    fontWeight: "600",
  },
  waitingSubText: {
    color: "white",
    fontSize: 14,
    textAlign: "center",
    opacity: 0.8,
    lineHeight: 20,
    marginBottom: 24,
  },
  waitingActions: {
    flexDirection: "row",
    gap: 12,
  },
  cancelButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  cancelButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "500",
  },
  rejoinButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  rejoinButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
  jitsiWrapper: {
    flex: 1,
    backgroundColor: "#000",
  },
  jitsiMeeting: {
    flex: 1,
  },
});

export default JitsiConsultation;
