export const setErrors = (
  message: string,
  fieldType: string[],
  cb: (v: any) => void,
) => {
  const errors: { [key: string]: any } = {};
  const msg = message.toString()?.toLowerCase();
  const types = [
    {
      key: "email",
      errors: ["exists", "already", "used", "email", "duplicate"],
    },
    {
      key: "confirmPassword",
      errors: ["password"],
    },
    {
      key: "username",
      errors: ["username"],
    },
  ];
  fieldType.forEach((field) => {
    types.forEach((type) => {
      if (field === type.key && type.errors.some((er) => msg.includes(er))) {
        errors[field] = message;
      }
    });
  });
  cb(errors);
};
export const generateError = (
  messages: { "field": string, "message": string}[],
  cb
) => {
  return messages.reduce((acc, curr) => {
    acc[curr.field] = curr.message;
    cb(curr.field, {
      ...curr,
      message: curr.message,
      type: 'min'
    })
    console.log(curr.field, curr.message)
    return acc;
  }, {} as { [key: string]: string });
};


