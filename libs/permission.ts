import { PermissionsAndroid, Platform } from "react-native";

export async function requestCameraAndAudioPermission() {
  try {
    if (Platform.OS !== "android") return;

    const granted = await PermissionsAndroid.requestMultiple([
      PermissionsAndroid.PERMISSIONS.CAMERA,
      PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
    ]);
    if (
      granted["android.permission.RECORD_AUDIO"] ===
        PermissionsAndroid.RESULTS.GRANTED &&
      granted["android.permission.CAMERA"] ===
        PermissionsAndroid.RESULTS.GRANTED
    ) {
      console.log("You can use the cameras & mic");
    } else {
      console.log("Permission denied");
      // alert("Permission denied");
    }
  } catch (err) {
    console.warn(err);
  }
}
