import AccountIcon from "@/assets/icons/Account";
import AppointmentIcon from "@/assets/icons/Appointment";
import HomeIcon from "@/assets/icons/Home";
import OrderIcon from "@/assets/icons/Order";
import LexAiIcon from "@/assets/icons/LexAi";
import {
  TopLeftNavIcons,
  TopRightNavIcons,
} from "@/components/navigation/TopNavIcons";
import HamburgerIcon from "@/assets/icons/Hamburger";
import AccountCurvedBottomIcon from "@/assets/icons/AccountCurvedBottom";
import ApplicationRoutes from "@/config/routes";
import PrescriptionIcon from "@/assets/icons/Prescription";
import NoteIcon from "@/assets/icons/Note";
import CallIcon from "@/assets/icons/Call";
import CapsuleIcon from "@/assets/icons/Capsule";
import TransparentCapsuleIcon from "@/assets/icons/TransparentCapsule";
import LabBagIcon from "@/assets/icons/LabBag";
import HospitalIcon from "@/assets/icons/Hospital";
import HospitalIcon2 from "@/assets/icons/Hospital2";
import HospitalIcon3 from "@/assets/icons/Hospital3";

export const bottomTabs = {
  home: HomeIcon,
  appointments: AppointmentIcon,
  orders: LexAiIcon,
  settings: HamburgerIcon,
};

export const tabs = [
  {
    name: "home",
    title: "Home",
    icon: HomeIcon,
    // headerTitleAlign: "center",
    // headerLeft: () => <AvatarAndName />,
    // headerRight: () => <TopBarButtons />,
    // headerTitleStyle: {
    //   opacity: 0
    // },
    headerShown: false,
  },
  {
    name: "appointments",
    title: "Appointments",
    icon: AppointmentIcon,
    headerShown: false,
  },
  {
    name: "prescriptions",
    title: "Prescriptions",
    icon: TransparentCapsuleIcon,
    headerTitleAlign: "center",
    headerLeft: () => <TopLeftNavIcons />,
    headerRight: () => <TopRightNavIcons />,
    headerShown: true,
  },
  {
    name: "settings",
    title: "More",
    icon: HamburgerIcon,
    headerTitleAlign: "center",
    headerLeft: () => <TopLeftNavIcons />,
    headerRight: () => <TopRightNavIcons />,
    headerShown: false,
  },
];

export const moreTabs = [
  {
    title: "Lab Tests",
    icon: LabBagIcon,
    route: ApplicationRoutes.SETTINGS.INDEX,
  },
  {
    title: "Notes",
    icon: NoteIcon,
    route: ApplicationRoutes.ORDERS.INDEX,
  },
  {
    title: "Patients",
    icon: HospitalIcon3,
    route: ApplicationRoutes.PRESCRIPTIONS.MY_PRESCRIPTIONS,
  },
  {
    title: "Account",
    icon: AccountCurvedBottomIcon,
    route: ApplicationRoutes.SETTINGS.INDEX,
  },
];
