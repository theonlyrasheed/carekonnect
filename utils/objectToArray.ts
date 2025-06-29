import _ from "lodash";
import { DateTime } from "luxon";
export function formatBoolean(value: boolean) {
  return value ? "Yes" : "No";
}

export function objectToArray(
  obj: any,
  exclude?: string[],
  valueCallback?: (val: string, k?: any) => any,
  include?: string[],
): any[] {
  const result = [];
  for (const key in obj) {
    if (exclude?.includes(key) || (include && !include.includes(key))) {
      continue;
    }
    if (obj.hasOwnProperty(key)) {
      const value = obj[key];

      if (_.isObject(value)) {
        result.push(...objectToArray(value, exclude, valueCallback, include));
      } else if (_.isArray(value)) {
        for (const item of value) {
          if (_.isObject(item)) {
            result.push(
              ...objectToArray(item, exclude, valueCallback, include),
            );
          } else {
            result.push({
              label: _.startCase(key),
              value: valueCallback?.(item, key) ?? item,
            });
          }
        }
      } else {
        let formattedValue = _.isBoolean(value)
          ? formatBoolean(value)
          : _.isNil(value) || _.isEmpty(value)
            ? "N/A"
            : value;
        formattedValue = DateTime.fromISO(value).isValid
          ? DateTime.fromISO(value).toLocaleString(DateTime.DATETIME_MED)
          : formattedValue;
        result.push({
          label: _.startCase(key),
          value: valueCallback?.(formattedValue, key) ?? formattedValue,
        });
      }
    }
  }
  return result;
}
