import {
  Text,
  View,
  ImageBackground,
  StyleSheet,
  Image,
  Dimensions,
} from "react-native";
import TextStyles from "@/constants/TextStyles";
import Button from "@/components/global/Button";
import { Colors } from "@/constants/Colors";
import { useEffect, useState } from "react";
import { Href, router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import toast from "@/libs/toast";
import { ThemedView } from "@/components/ThemedView";
import { scale } from "react-native-size-matters";
import { usePushNotifications } from "@/hooks/usePushNotifications";
import { savePushToken } from "@/services/notification.service";

const onboarding1 = require("@/assets/images/onboarding/onboarding1.jpg");
const onboarding2 = require("@/assets/images/onboarding/onboarding2.jpeg");
const onboarding3 = require("@/assets/images/onboarding/onboarding3.jpeg");
const onboarding4 = require("@/assets/images/onboarding/onboarding4.jpeg");

export default function OnboardingIndex() {
  const backgrounds = [onboarding1, onboarding2, onboarding3, onboarding4];
  const headings = [
    "Because Your Health Matters",
    "Na Matter For Everyone",
    "Find Qualified Health Experts",
    "Start Your Path To Wellness",
  ];
  const [currentBackgroundImageIndex, setCurrentBackgroundImageIndex] =
    useState<number>(0);
  const [currentHeadingIndex, setCurrentHeadingIndex] = useState<number>(0);
  const { expoPushToken, saveToken } = usePushNotifications();

  // useEffect(() => {
  //   const saveTokenIfReady = async () => {
  //     if (
  //       expoPushToken &&
  //       expoPushToken !== "" &&
  //       !expoPushToken.includes("Error")
  //     ) {
  //       console.log("Saving push token:", expoPushToken);
  //       try {
  //         const res = await savePushToken({ token: expoPushToken });
  //         console.log("Push token saved successfully", res);
  //       } catch (error) {
  //         console.error("Error saving push token:", error);
  //       }
  //     }
  //   };

  //   saveTokenIfReady();
  // }, [expoPushToken]);

  useEffect(() => {
    const changeBackgroundAndTextInterval = setInterval(() => {
      setCurrentBackgroundImageIndex((prev) => {
        if (prev == backgrounds.length - 1) {
          return 0;
        }
        return prev + 1;
      });

      setCurrentHeadingIndex((prev) => {
        if (prev == backgrounds.length - 1) {
          return 0;
        }
        return prev + 1;
      });
    }, 4000);

    return () => {
      clearInterval(changeBackgroundAndTextInterval);
    };
  }, []);

  return (
    <ImageBackground
      resizeMode="cover"
      imageStyle={{ alignSelf: "flex-start" }}
      source={backgrounds[currentBackgroundImageIndex]}
      style={styles.imageBackground}
    >
      <View style={styles.overlay} />
      <ThemedView center style={styles.content}>
        <View style={styles.textAndButtonsContainer}>
          <View style={styles.textContainer}>
            <Text style={styles.headingText}>
              {headings[currentHeadingIndex]}
            </Text>
            <Text style={styles.bodyText}>
              Everyone deserves access to quality care and wellness resources,
              to live their best life.
            </Text>
          </View>

          <View style={{ gap: 16 }}>
            <Button
              text="Every step counts — Start today"
              backgroundColor="#446832"
              hoverColor={Colors.GREEN.SIX}
              onPress={() => router.replace(ApplicationRoutes.AUTH.SIGNUP)}
              // onPress={() => toast.error('Test Error')}
            />
            <Button
              text="Already have an account"
              backgroundColor="#55624C"
              hoverColor={Colors.BROWN.SIX}
              // onPress={() => toast.warn('Test Error')}
              onPress={() => router.push(ApplicationRoutes.AUTH.SIGNIN)}
              extraStyles={{ backgroundColor: Colors.OTHERS.NATURE_SURROUNDS }}
            />
          </View>
        </View>

        <View style={{ width: "100%", alignItems: "center" }}>
          <Image
            source={require("@/assets/images/logo/logo-white.png")}
            style={{ width: 224, height: 41 }}
          />
        </View>
      </ThemedView>
    </ImageBackground>
  );
}
const { width } = Dimensions.get("screen");

const styles = StyleSheet.create({
  imageBackground: {
    flex: 1,
    paddingHorizontal: 20,
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.2)",
  },
  content: {
    display: "flex",
    flex: 1,
    justifyContent: "flex-end",
    gap: 180,
    paddingVertical: 20,
    maxWidth: scale(width - 20),
  },
  textAndButtonsContainer: {
    gap: 40,
  },
  textContainer: {
    gap: 16,
  },
  headingText: {
    fontSize: 48,
    color: "#ffffff",
    fontWeight: "700",
    fontFamily: "Roboto-Regular",
  },
  bodyText: {
    ...TextStyles.BODY.XL,
    color: "#ffffff",
    fontWeight: "500",
  },
});
