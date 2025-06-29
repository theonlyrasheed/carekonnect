export const getOptionsType = (name: string, fields: any) => {
  
  if (name === 'bback'){
    return fields?.options?.map(({  key }) => ({
      label: key,
      value: key,
      name: key,
    }));
  }

};
