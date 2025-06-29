import { DateTime } from "luxon";

export const maxMinDate = (name: string) => {
  const type = name?.toLowerCase();
  switch (type) {
    case "date":
    case "datetime":
      return new Date();
    case "date_of_birth":
    case "dateofbirth":
    case "dateofbirth":
    case "dob":
      return DateTime.now().minus({ years: 17 }).toJSDate();

    case "travel_end_date":
      return DateTime.now().plus({ year: 2 }).toJSDate();

    case "kycissuedate":
    case "travel_start_end":
    case "orgregdate":
      return new Date();
  }
  return undefined;
};

export const minDate = (name: string) => {
  const type = name?.toLowerCase();
  switch (type) {
    case "depaturedate":
    case "arrivaldate":
    case "inspectionDateTime":
      return new Date();
    case "travel_start_date":
      return DateTime.now().toJSDate();

    case "travel_end_date":
      return DateTime.now().plus({ days: 2 }).toJSDate();

    // return new Date();
    case "kycexpirydate":
      return DateTime.now().minus({ day: 1 }).toJSDate();
  }
  return undefined;
};
