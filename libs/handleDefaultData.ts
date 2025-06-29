import * as keys from "@/constants/asyncStorage";
// import AsyncStorage from "@react-native-async-storage/async-storage";
import * as defaultValueKeys from "@/constants/defaultValueDataMap";
import _ from "lodash";
import { alwaysIgnoreFields } from "./alwaysIgnoreFields";

export const handleDefaultData = (key: string, defaultValue: any = ""): any => {
  // if (key) return defaultValue;

  if (alwaysIgnoreFields(key) || !key) return defaultValue;
  return defaultValue;
  // const store = (useAppStore.getState().app || {}) as Record<string, any>;
  // let keyName = Object.entries(defaultValueKeys as any).reduce((acc, cur) => {
  //   const [_key, values] = cur as [string, string[]];
  //   const k = values?.findIndex((k) => k.toLowerCase() === key.toLowerCase());
  //   if (k >= 0) {
  //     const v = values?.find(
  //       (d) =>
  //         store?.[keys.metaDataDumpKey]?.[d] || store?.[keys.userLoginKey]?.[d],
  //     );
  //     if (v) return v || acc;
  //   }
  //   if (
  //     store?.[keys.metaDataDumpKey]?.[key] ||
  //     store?.[keys.userLoginKey]?.[key]
  //   ) {
  //     return key || acc;
  //   }
  //   return acc || key;
  // }, "");
  // const value = store?.[keys.metaDataDumpKey]?.[keyName] || defaultValue;
  // return value || store?.[keys.userLoginKey]?.[keyName];
};

/**
 * Saves data to async storage.
 *
 * @param {Record<string, any>} payload - Data to be saved.
 * @param {keyof typeof keys} [key=metaDataDumpKey] - Optional key to store the data.
 * @returns {Promise<void>} A promise that resolves when data is saved.
 */
// export const saveDefaultData = async (
//   payload: Record<string, any>,
//   __: any,
// ): Promise<void> => {
//   const key: keyof typeof keys = "metaDataDumpKey";
//   const values = Object.entries(payload).filter(([_, value]) => value !== "");
//   // Check if payload is empty
//   if (values.length === 0) {
//     return;
//   }
//   const cleanedPayload = Object.fromEntries(values);

//   // Get existing data from async storage
//   const storedData = safeJSON(await AsyncStorage.getItem(keys[key]), {});

//   // Merge existing data with the payload
//   const mergedData = _.mergeWith(
//     storedData,
//     cleanedPayload,
//     (objValue, srcValue) => {
//       if (!srcValue) {
//         return objValue;
//       }
//       return srcValue;
//     },
//   );

//   // Save the merged data back to async storage
//   await AsyncStorage.setItem(keys[key], JSON.stringify(mergedData));
// };
