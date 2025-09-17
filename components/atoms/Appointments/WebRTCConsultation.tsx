import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { mediaDevices, RTCPeerConnection, RTCView } from "react-native-webrtc";

import { Colors } from "@/constants/Colors";
import { IUser } from "@/interfaces/user-account";
import { requestCameraAndAudioPermission } from "@/libs/permission";

interface WebRTCConsultationProps {
  sessionId: string;
  signature: string;
  topic: string;
  user: IUser;
  onBack?: () => void;
}

const { width, height } = Dimensions.get("window");

const WebRTCConsultation: React.FC<WebRTCConsultationProps> = ({
  sessionId,
  signature,
  topic,
  user,
  onBack,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [localStream, setLocalStream] = useState<any>(null);
  const [remoteStream, setRemoteStream] = useState<any>(null);
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(false);

  const peerConnection = useRef<RTCPeerConnection | null>(null);
  const localVideoRef = useRef<any>(null);
  const remoteVideoRef = useRef<any>(null);

  const configuration = {
    iceServers: [
      { urls: "stun:stun.l.google.com:19302" },
      { urls: "stun:stun1.l.google.com:19302" },
    ],
  };

  const handleClose = useCallback(() => {
    if (onBack) {
      onBack();
    }
  }, [onBack]);

  const handleCancel = useCallback(() => {
    Alert.alert(
      "Leave Consultation",
      "Are you sure you want to leave the consultation?",
      [
        { text: "Stay", style: "cancel" },
        { text: "Leave", style: "destructive", onPress: handleClose },
      ]
    );
  }, [handleClose]);

  const setupWebRTC = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Request permissions
      await requestCameraAndAudioPermission();

      // Create peer connection
      peerConnection.current = new RTCPeerConnection(configuration);

      // Get local media stream
      const stream = await mediaDevices.getUserMedia({
        audio: true,
        video: {
          width: 640,
          height: 480,
          frameRate: 30,
          facingMode: "user",
        },
      });

      setLocalStream(stream);

      // Add local stream to peer connection
      stream.getTracks().forEach((track) => {
        if (peerConnection.current) {
          peerConnection.current.addTrack(track, stream);
        }
      });

      // Handle remote stream
      if (peerConnection.current) {
        // @ts-ignore - WebRTC types may not be fully compatible
        peerConnection.current.ontrack = (event: any) => {
          setRemoteStream(event.streams[0]);
        };

        // Handle ICE candidates
        // @ts-ignore - WebRTC types may not be fully compatible
        peerConnection.current.onicecandidate = (event: any) => {
          if (event.candidate) {
            // Send candidate to remote peer (implement your signaling)
            console.log("ICE candidate:", event.candidate);
          }
        };
      }

      setIsLoading(false);
    } catch (error) {
      console.error("WebRTC setup error:", error);
      setError(
        "Failed to initialize WebRTC. Please check camera and microphone permissions."
      );
      setIsLoading(false);
    }
  }, []);

  const toggleAudio = useCallback(() => {
    if (localStream) {
      const audioTrack = localStream.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsAudioMuted(!audioTrack.enabled);
      }
    }
  }, [localStream]);

  const toggleVideo = useCallback(() => {
    if (localStream) {
      const videoTrack = localStream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsVideoMuted(!videoTrack.enabled);
      }
    }
  }, [localStream]);

  const leaveSession = useCallback(() => {
    if (localStream) {
      localStream.getTracks().forEach((track: any) => track.stop());
    }
    if (peerConnection.current) {
      peerConnection.current.close();
    }
    handleClose();
  }, [localStream, handleClose]);

  useEffect(() => {
    setupWebRTC();
    return () => {
      if (localStream) {
        localStream.getTracks().forEach((track: any) => track.stop());
      }
      if (peerConnection.current) {
        peerConnection.current.close();
      }
    };
  }, [setupWebRTC]);

  if (isLoading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size='large' color='#007AFF' />
          <Text style={styles.loadingText}>Initializing WebRTC...</Text>
          <Text style={styles.loadingSubText}>
            Please wait while we connect you to your doctor.
          </Text>
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={setupWebRTC}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.backButton} onPress={handleClose}>
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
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
        <Text style={styles.headerTitle}>WebRTC Consultation</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Video Views */}
      <View style={styles.videoContainer}>
        {remoteStream && (
          <RTCView
            ref={remoteVideoRef}
            streamURL={remoteStream.toURL()}
            style={styles.remoteVideo}
            objectFit='cover'
          />
        )}

        {localStream && (
          <RTCView
            ref={localVideoRef}
            streamURL={localStream.toURL()}
            style={styles.localVideo}
            objectFit='cover'
          />
        )}
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <TouchableOpacity
          style={[
            styles.controlButton,
            isAudioMuted && styles.controlButtonMuted,
          ]}
          onPress={toggleAudio}
        >
          <Text style={styles.controlButtonText}>
            {isAudioMuted ? "🔇" : "🎤"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.controlButton,
            isVideoMuted && styles.controlButtonMuted,
          ]}
          onPress={toggleVideo}
        >
          <Text style={styles.controlButtonText}>
            {isVideoMuted ? "📹" : "📷"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlButton, styles.controlButtonLeave]}
          onPress={leaveSession}
        >
          <Text style={styles.controlButtonText}>📞</Text>
        </TouchableOpacity>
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
  videoContainer: {
    flex: 1,
    position: "relative",
  },
  remoteVideo: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  localVideo: {
    position: "absolute",
    top: 20,
    right: 20,
    width: 120,
    height: 160,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "white",
  },
  controls: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
    paddingHorizontal: 16,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
  },
  controlButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#007AFF",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 10,
  },
  controlButtonMuted: {
    backgroundColor: "#FF3B30",
  },
  controlButtonLeave: {
    backgroundColor: "#FF3B30",
  },
  controlButtonText: {
    fontSize: 24,
  },
});

export default WebRTCConsultation;
