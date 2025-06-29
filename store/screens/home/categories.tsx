import ApplicationRoutes from "@/config/routes";
import { Href } from "expo-router";
import StethoscopeIcon2 from "@/assets/icons/StethoscopeIcon2";
import HospitalIcon2 from "@/assets/icons/Hospital2";
import PharmacyIcon from "@/assets/icons/Pharmacy";
import LabIcon2 from "@/assets/icons/Lab2";

const homeCategories = [
  {
    title: "Doctors",
    backgroundColor: "#C4EFAC",
    href: ApplicationRoutes.DOCTORS.INDEX,
    svg: <StethoscopeIcon2 />,
  },
  {
    title: "Hospitals",
    backgroundColor: "#D8E7CB",
    href: "/",
    svg: <HospitalIcon2 />,
  },
  {
    title: "Pharmacies",
    backgroundColor: "#BBEBEC",
    href: ApplicationRoutes.PHARMACIES.INDEX,
    svg: <PharmacyIcon />,
  },
  {
    title: "Labs",
    backgroundColor: "#BBEBEC",
    href: "/",
    svg: <LabIcon2 />,
  },
];

export default homeCategories;
