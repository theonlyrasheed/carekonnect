import _ from "lodash";
export const toBoolean = (value: string): boolean => {
  return !_.isEmpty(value) && !!value;
};
