export const safeJSON = (value: any, def?: any): any => {
  try {
    return JSON.parse(value) || def;
  } catch (e) {
    return def || value;
  }
};
