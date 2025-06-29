import { track } from "@/utils/mixpanel";
import { IEnv } from "@/env/interface";
import env from "@/env";

export const getEnv = <T>(key: IEnv) => {
  // @ts-ignore
  const data = (env || window?.$sponsornext)?.[key];
  track?.("env.get", { key, data });
  return data as T;
};
console.log(env);
export default { get: getEnv };
