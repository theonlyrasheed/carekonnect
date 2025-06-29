export const alwaysIgnoreFields = (name: string) => {  
  return [
    "make_id",
    "model_id",
  ].includes(name);
};
export const alwaysIgnoreTypes = (name: string) => {
  return ["select"].includes(name?.toLowerCase());
};

export const alwaysIgnoreInspectionForm = (name: string) => {
  return ['nem'].includes(name?.toLowerCase());
}