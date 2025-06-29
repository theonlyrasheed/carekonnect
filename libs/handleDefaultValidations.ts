import * as keys from "@/constants/defaultValueDataMap"
import { DateTime } from "luxon";

export const handleDefaultValidations = (fields: any) => {
  const validationOptions = {...(fields.validationOptions || {})};

  if (fields.name === "startDate" && fields.type === "date") {
    validationOptions.maxDate = new Date();
  }
  if (["ins_date", "inspectionDateTime"].includes(fields.name)) {
    validationOptions.minDate =DateTime.now().plus({ days: 1 }).toJSDate();;
  }
  if (keys.dob.includes(fields.name) && fields?.product?.categoryName?.toString()?.toLowerCase()?.includes('motor')){
    validationOptions.maxDate =DateTime.now().minus({ years: 18 }).toJSDate();;
  }
  if (fields.name === 'vehValue' || fields.name === 'amount'){
    validationOptions.min = 4
    validationOptions.max = 17
    validationOptions.pattern = /^(1|2|3|4|5|6|7|8|9)[0-9]*$/
  }
  if (keys.chasisNumber.includes(fields.name)){
    validationOptions.min = 16
    validationOptions.max = 17
  }
  if (keys.registrationNumber.includes(fields.name)){
    validationOptions.min = 6
    validationOptions.max = 33
  }
  if ([...keys.phone, 'ins_contact', 'phoneLine2', 'phoneLine', "phoneLine1", 'phone_no'].includes(fields.name)){
    validationOptions.min = 10
    validationOptions.max = 11
    validationOptions.pattern = /^[0-9]+$/
  }

  if (['year', 'manuYear'].includes(fields.name)){
    validationOptions.min = 4
    validationOptions.max = 4
    validationOptions.pattern = /^(19|20)[0-9]*$/
  }
  
  if (['numberOfSeats'].includes(fields.name)){
    validationOptions.min = 1
    validationOptions.max = 3
    validationOptions.pattern = /^(1|[1-9][0-9]?)$/
  }
  if (['passportNo','passport_number'].includes(fields.name)){
    validationOptions.min = 5
    validationOptions.max = 13
    validationOptions.pattern = /^[a-zA-Z0-9]{5,13}$/
  }
  
  return validationOptions;
};
