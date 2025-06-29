import { ITabData } from "@/interfaces/settings";

export const settingsScreenTitles = [
  {
    name: "index",
    title: "Profile",
    headerShown: true,
  },
];

export const delivered: ITabData[] = [
  {
    id: "1",
    title: "Blood Test",
    date: " Nov. 3, 2024",
    lab: "OgTrust Diagnostics",
    status: "Ready",
  },
  {
    id: "2",
    title: "Urine Test",
    date: " Nov. 4, 2024",
    lab: "MedTrust Diagnostics",
    status: "Ready",
  },
];

export const pending = [
  {
    id: "3",
    title: "Blood Test",
    date: " Dec. 5, 2024",
    lab: "Obcare Diagnostics",
    status: "Pending",
  },
  {
    id: "4",
    title: "Urine Test",
    date: " Jan. 3, 2024",
    lab: "Medicare Diagnostics",
    status: "Pending",
  },
];

export const cancelled = [
  {
    id: "5",
    title: "Blood Test",
    date: " June. 3, 2024",
    lab: "MedTrust Diagnostics",
    status: "Completed",
  },
  {
    id: "6",
    title: "Urine Test",
    date: " Feb. 3, 2024",
    lab: "MedTrust Diagnostics",
    status: "Completed",
  },
];

export const completed = [
  {
    id: "5",
    title: "Blood Test",
    date: " Nov. 3, 2024",
    lab: "MedTrust Diagnostics",
    status: "Completed",
  },
  {
    id: "6",
    title: "Urine Test",
    date: " May. 3, 2024",
    lab: "MedTrust Diagnostics",
    status: "Completed",
  },
];
