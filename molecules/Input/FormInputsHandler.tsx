import React from "react";
import { loader } from "@/atom/Loader";
import { httpService } from "@/services/server";
import { View } from "react-native";
import CustomService from "@/services/custom.service";
import leadwayVehicleMake from "@/constants/leadway-vehicle-make.json";
import { formProductCode } from "@/store/form.productCode";

interface FormInputsHandlerProps {
  formValues: Record<any, any>;
  setFormValue: (key: string, value: any) => void;
  handleChange?: (value: any) => void;
  form: {
    name: any;
    dependsOn?: string;
    [key: string]: any;
  };
  children:
    | React.ReactNode
    | ((props: FormInputsHandlerProps["form"]) => React.ReactNode);
}
export const FormInputsHandler: React.FC<FormInputsHandlerProps> = ({
  form: props,
  children,
  formValues,
}) => {
  const [showChildren, setShowChildren] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [lastMakeValue, setLastMakeValue] = React.useState("");
  const [customProps, setCustomProps] = React.useState(props);
  if (props?.dependsOn) {
    // props.setFormValue(props.name, props.formValues[props.dependsOn]);
  }
  // // if (props?.name === "productCode") {
  // // props.setFormValue(props.name, props.formValues[props.dependsOn]);

  // // }
  const getVehicleModel = async () => {
    try {
      if (props?.optionsApiEndpoint) {
        if (
          props.name === "model_id" &&
          props?.dependsOn === "make_id" &&
          formValues.make_id &&
          lastMakeValue !== formValues.make_id
        ) {
          // make api call to endpoint to fetch data to populate
          const { data } = await CustomService.getLeadWayModel(
            props.optionsApiEndpoint,
            { [props.dependsOn]: formValues[props.dependsOn] },
          );
          setLastMakeValue(formValues.make_id);
          setCustomProps({
            ...props,
            type: "select",
            options: data,
          });
        }
      }
    } catch (e) {
    } finally {
      setLoading(false);
      loader.hide("form-input-handler");
      setShowChildren(true);
    }
  };

  const getVehicleMake = async () => {
    setShowChildren(false);
    setLoading(true);
    try {
      if (props?.optionsApiEndpoint) {
        if (props.name === "make_id" && props?.options?.length <= 0) {
          setCustomProps({
            ...props,
            type: "select",
            options: leadwayVehicleMake,
          });
        }
      }
    } catch (e) {
    } finally {
      setLoading(false);
      loader.hide("form-input-handler");
      setShowChildren(true);
    }
  };

  React.useEffect(() => {
    // getVehicleMake();
  }, [formValues]);

  React.useEffect(() => {
    // getVehicleMake();
    console.log(formValues?.make_id, "formValues?.make_id");
    getVehicleModel();
  }, [formValues?.make_id]);

  if (props?.dependsOn) {
    if (!formValues[props.dependsOn]) {
      return null;
    }
  }
  if (!showChildren) return null;
  if (typeof children !== "function") {
    return <>{children}</>;
  }

  if (customProps) {
    return <>{children({ ...(props || {}), ...(customProps || {}) })}</>;
  }
  return <>{children({ ...(props || {}) })}</>;
};
