import { z } from "zod";
import { FormQuery } from "@/interface/schema";
import { FormikValues } from "formik";
import { alwaysIgnoreFields } from "@/utils/alwaysIgnoreFields";

export const createSchema = <T>(
  form: FormQuery[],
  defaultValue?: Record<any, any>,
) => {
  const initialData = {} as T & FormikValues;
  const steps = form?.reduce?.((acc, cur) => {
    // @ts-ignore
    initialData[cur.name] = alwaysIgnoreFields(cur.name)
      ? ""
      : cur?.defaultValue || "";
    let val;

    if (cur.type === "email" && !cur.disabled) {
      val = Yup.string()
        .email(`Enter a valid ${cur.label}`)
        .required(`Please enter ${cur.label}`);
    } else if (cur.type === "document") {
      val = Yup.array(Yup.object());
    } else {
      val = Yup.string().trim().required(`Please enter ${cur.label}`);
    }
    const options = Array.isArray(cur.options)
      ? cur.validationOptions
      : cur.options || cur.validationOptions || {};

    if (
      options?.required === false ||
      options?.isRequired === false ||
      cur?.isRequired === false
    ) {
      // @ts-ignore
      val = val.notRequired();
    }
    if (options?.sameAs) {
      val = val.oneOf(
        [Yup.ref(`${options?.sameAs}`)],
        `${cur.label} must match`,
      );
    }

    if (options?.minLength) {
      val = val.min(
        options.minLength,
        `${cur.label} must be at least ${options.minLength} characters`,
      );
    }
    if (options?.maxLength) {
      val = val.max(
        options.maxLength,
        `${cur.label} must be at most ${options.maxLength} characters`,
      );
    }
    if (options?.min) {
      val = val.min(
        options.min,
        `${cur.label} must be at least ${options.min}`,
      );
    }
    if (options?.max) {
      val = val.max(options.max, `${cur.label} must be at most ${options.max}`);
    }
    if (options?.pattern) {
      val = val.matches(RegExp(options.pattern), `${cur.label} is not valid`);
    }
    if (options?.required) {
      val = val.required(`${cur.label} is required`);
    }
    if (options?.length && !Array.isArray(options)) {
      val = val.length(options?.length, `${cur.label} is required`);
    }
    if (options?.notRequired) {
      val = val.notRequired();
    }
    if (options?.trim) {
      val = val.trim();
    }
    if (options?.isLowercase) {
      val = val.lowercase();
    }

    if (options?.isUppercase) {
      val = val.uppercase();
    }

    if (options?.isStrict) {
      val = val.strict();
    }

    if (options?.isStrip) {
      val = val.strip() as any;
    }

    if (options?.isUrl) {
      val = val.url(`${cur.label} must be a valid url`);
    }
    if (options?.isEmail) {
      val = val.email(`${cur.label} must be a valid email`);
    }
    if (options?.isReadonly || options?.isReadOnly || cur.isReadOnly) {
      val = val.equals([cur?.defaultValue]) as any;
    }

    if (
      cur?.regexValidationPattern &&
      cur?.regexValidationPattern !== "^\\+\\d{11}$"
    ) {
      val = val.matches(
        RegExp(cur.regexValidationPattern),
        `${cur.label} is not valid`,
      );
    }
    if (cur.disabled) {
      val = val.notRequired();
    }
    if (cur?.validationOptions?.equal) {
      val = val.oneOf(
        [cur?.validationOptions?.equal],
        cur?.validationOptions?.equalMessage || `${cur.label} must match`,
      );
    }
    return { ...acc, [cur.name]: val };
  }, {});
  return {
    schema: Yup.object().shape({
      ...steps,
    }),
    initialData: {
      ...initialData,
      ...(defaultValue ?? {}),
    },
  };
};
