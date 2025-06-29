import * as dataMap from "@/constants/defaultValueDataMap";
import { countries } from "@/constants/countryData";
import { DateTime } from "luxon";
import { startCase } from "lodash";
import { alwaysIgnoreFields } from "./alwaysIgnoreFields";
import { getOptionsType } from "./getOptionsType";
import { handleDefaultValidations } from "./handleDefaultValidations";
import { handleDefaultData } from "./handleDefaultData";
import { trackError } from "@/services/mixpanel";

export const formatFormFields = (
  fieldsObject: any,
  includeDefault: boolean = true,
) => {
try {

  const fields = { ...fieldsObject };
  let name =
    (fields?.fieldId || fields?.name || fields?.key)?.toString?.() || "";
  let type = (fields?.inputType || fields?.type || "")
    ?.toString?.()
    ?.toLowerCase?.();

  const isDateType = ["time", "date"]?.some((item) =>
    name?.toLowerCase()?.includes(item),
  );
  type = isDateType
    ? name?.toLowerCase()?.includes("time")
      ? "datetime"
      : "date"
    : type;
  let defaultValue = fields.value || fields?.defaultValue || "";
  if (defaultValue && isDateType && !name?.toLowerCase()?.includes("time")) {
    defaultValue = DateTime.fromJSDate(new Date(defaultValue)).toFormat("yyyy-MM-dd");
  }
  let keyboardType;
  let placeholder = fields?.placeholder;
  if (["number", "year"].some((v) => type.includes(v)))
    keyboardType = "numeric";

  if (["email"].some((v) => type.includes(v))) keyboardType = "email-address";
  if (["phone"].some((v) => type.includes(v))) keyboardType = "phone-pad";
  if (["password"].some((v) => type.includes(v)))
    keyboardType = "visible-password";

  if (dataMap.country.some((v) => name?.toLowerCase()?.includes(v))) {
    type = fields.options?.length < 10 ? "select" : "country";
    placeholder = `Select ${fields.label || ""}`;
    fields.options = fields.options?.length > 0 ? fields.options : countries;
  }

  if (fields.options && Array.isArray(fields.options)) {
    fields.options = fields.options.map((option: any) => {
      if (typeof option === "string") {
        const label = startCase(option);
        return { label, value: option, key: option, name: option };
      }
      return option;
    });
  }

  let noDefaultValue =
    (fields?.value && typeof fields.value === "object") || !includeDefault;

  let value = noDefaultValue
    ? fields?.value
    : handleDefaultData(name, defaultValue);

  defaultValue = noDefaultValue
    ? fields?.defaultValue
    : handleDefaultData(name, defaultValue);
  value = !alwaysIgnoreFields(name) ? value : "";
  defaultValue = !alwaysIgnoreFields(name) ? defaultValue : "";
  
  const options = type !== 'country'  ? getOptionsType(name, fields) : fields?.options;
  
  if (options && options.length || (Array.isArray(fields?.options) && fields?.options?.length)) {
    type = type === 'country' ? type :"select";
  }

  fields.validationOptions = handleDefaultValidations({...fields, name, type});
  const handleChange = (value: any) => {
    if (fields?.handleChange) {
      return fields.handleChange(value)
    }
    return fields.onChange?.(value);
  };

  return {
    handleChange,
    keyboardType,
    allowedFileTypes: null,
    allowsMultiple: false,
    dependsOn: null,
    fieldId: "make_id",
    fieldName: "Make",
    inputType: "Select",
    // isRequired: true,
    readOnly: fields?.readOnly || fields?.isReadonly || fields.isReadOnly,
    isRequired: fields?.isRequired || fields?.required,
    maxFileSize: null,
    optionsApiEndpoint: null,
    regexValidationPattern: null,
    ...fields,
    placeholder,
    label: fields?.displayName || fields?.label || fields?.fieldName,
    value,
    defaultValue,
    type,
    name,
    options:
      options ||
      (fields.options || [])?.map?.((option: any) => ({
        ...option,
        label: option?.name || option.label || option.value,
        value:
          option?.key ||
          option.id ||
          option?.name ||
          option.value ||
          option.label,
      })) ||
      fields.options,
  };
} catch (error) {
  trackError("formatFormFields", { 
    m: error instanceof Error ? error.message : 'Unknown error', 
    stack: error instanceof Error ? error.stack : undefined 
  })
  console.log(error)
  return fieldsObject;
}
};
