import * as keys from "@/constants/asyncStorage";
import * as defaultValueKeys from "@/constants/defaultValueDataMap";
import _ from "lodash";
import { alwaysIgnoreFields } from "./alwaysIgnoreFields";
import { safeJSON } from '@/utils/safeJSON';
import useAppStore from "@/store/zustand/app.zustand";

/**
 * @param key
 * @param defaultValue
 * @return {any} value of key in store or default value
 */
export const handleDefaultData = (key: string, defaultValue: any = ""): any => {
  // if (key) return defaultValue;

  if (alwaysIgnoreFields(key) || !key) return defaultValue;
  return defaultValue;
};

/**
 * Saves data to async storage.
 *
 * @param {Record<string, any>} payload - Data to be saved.
 * @param {keyof typeof keys} [key=metaDataDumpKey] - Optional key to store the data.
 * @returns {Promise<void>} A promise that resolves when data is saved.
 */
export const saveDefaultData = async (
  payload: Record<string, any>,
  __: any,
): Promise<void> => {
  const key: keyof typeof keys = "metaDataDumpKey";
  const values = Object.entries(payload).filter(([_, value]) => value !== "");
  // Check if payload is empty
  if (values.length === 0) {
    return;
  }
  const cleanedPayload = Object.fromEntries(values);

  // Get existing data from async storage
  const storedData = safeJSON({}, {});

  // Merge existing data with the payload
  const mergedData = _.mergeWith(
    storedData,
    cleanedPayload,
    (objValue, srcValue) => {
      if (!srcValue) {
        return objValue;
      }
      return srcValue;
    },
  );

  // Save the merged data back to async storage
  // await AsyncStorage.setItem(keys[key], JSON.stringify(mergedData));
};
