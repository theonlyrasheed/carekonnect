import envDev from "./env.dev";
import envProd from "./env.prod";
import envStaging from "./env.staging";
let isLocal = process.env.APP_NODE_ENV !== "production";
let isStaging =
  process.env.NODE_ENV === "staging" || process.env.APP_NODE_ENV === "preview";
  
export const env = isStaging ? envStaging : !isLocal ? envProd : envDev;
export default env;
