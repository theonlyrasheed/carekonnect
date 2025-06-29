export const environment = {
  PREV_BUILD_DATE: "Tue, 27 May 2025 22:04:51 GMT",
  SERVICE_NAME: "Hex.EmmsDan.DefaultServiceName",
  BASE_API_URL:
    // "http://localhost:9002/v1",
    process.env.EXPO_PUBLIC_API_URL ||
    "https://api.carekonnect.hexifysolutions.com/v1",
    // "https://whale-uncommon-sheep.ngrok-free.app/v1",
  MIXPANEL_KEY: "2f334b9950424bb07a720eb1623e331f",
  MAINTENANCE_MODE: false,
  BUILD_DATE: "Thu, 29 May 2025 19:14:58 GMT",
  EXPO_PUBLIC_CLOUDINARY_CLOUDNAME:
    process.env.EXPO_PUBLIC_CLOUDINARY_CLOUDNAME || "",
  EXPO_PUBLIC_API_URL: process.env.EXPO_PUBLIC_API_URL || "",
  EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET:
    process.env.EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "",
  SENTRY_DNS:
    "https://f951fd22be9a0d46b6911d9666f55ddd@o4509046893117440.ingest.de.sentry.io/4509046896722000",
    MEETING_URL: "https://carekonnect-provider.hexifysolutions.com/call"
};

export default environment;
