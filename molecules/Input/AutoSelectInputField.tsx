import CustomInput from "@/components/global/Inputs/TextInput";
import { DateInput } from "./DateInput";
import SelectInput from "@/components/global/Inputs/SelectInput";
import OverlayInput from "@/molecules/Input/CountryInput";
import { countries } from "@/constants/countryData";
import React from "react";
import UploadService from "@/services/upload.service";
import { formatFormFields } from "@/libs/formatFormFields";
import FileUpload from "@/components/global/Inputs/FileUpload";
import { trackError } from "@/services/mixpanel";
type Option = {
  label: string;
  value: string;
};
export interface InterfaceAutoSelector {
  name: string;
  label: string;
  type: string;
  options?: Option[];

  placeholder?: string;

  showIcon?: string;

  value: string;
  error: any;
  handleChange: (value: any) => any;
  includeDefault?: boolean;
}
export default React.forwardRef(function AutoSelectInputField(
  propsMain: InterfaceAutoSelector,
  ref
) {
  try {
    trackError("input-error-ni in try", {
      propsMain,
      pl: "before-formatFormFields",
    });
    const { value, ...props } = formatFormFields(
      propsMain,
      propsMain.includeDefault
    );

    trackError("input-error-ni in try", {
      msg: propsMain,
      pl: "after-formatFormFields",
    });

    React.useEffect(() => {
      if (value && value !== propsMain.value) {
        props?.handleChange?.(value);
      }
    }, []);

    const checkboxes = () => {
      return (
        <CheckBox
          {...props}
          label={props.label}
          checked={value}
          onChange={props.handleChange}
          errorMessage={props.error}
        />
      );
    };
    switch (props.type?.toLowerCase()) {
      case "checkbox:":
        return checkboxes();
      case "date":
      case "dateTime".toLowerCase():
        return (
          <DateInput
            {...props}
            ref={ref}
            value={new Date(value)}
            onChange={props.handleChange}
            errorMessage={props.error}
            type={props.type}
            iconName="calendar"
            iconType="antdesign"
          />
        );
      case "country":
      case "select":
        return (
          <OverlayInput
            {...props}
            countryData={countries}
            value={value}
            setFieldValue={props.handleChange}
            field={props.name}
            errorMessage={props.error}
          />
        );
      case "document":
      case "files":
        return (
          <FileUpload
            value={props?.defaultValue || value}
            onChange={(files) => {
              props.handleChange(files);
            }}
            onRemove={(url) =>
              UploadService.deleteDocument({
                name: url,
                url,
                id: props.apiId,
              })
            }
          />
        );
      case "selector":
        if (props.options?.length > 0) {
          return (
            <SelectInput
              {...props}
              ref={ref}
              options={props.options}
              label={props.label}
              placeholder={props.placeholder ?? props.label}
              defaultValue={value}
              onSelect={props.handleChange}
              // @ts-ignore
              errorMessage={props.error}
            />
          );
        }
    }
    if (props.name?.toLowerCase()?.startsWith("is")) {
      return checkboxes();
    }
    return (
      <>
        <CustomInput
          {...propsMain}
          ref={ref}
          // @ts-ignore
          label={props.label}
          placeholder={props.placeholder ?? props.label}
          defaultValue={value}
          onChange={props.handleChange}
          errorMessage={props.error}
          type={props.type}
        />
      </>
    );
  } catch (error) {
    trackError("input-error-ni", { msg: error?.message, error, propsMain });
    console.log(error);
    return (
      <CustomInput
        // @ts-ignore
        onChange={propsMain?.handleChange}
        {...propsMain}
      />
    );
  }
});
