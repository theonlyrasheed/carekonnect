import CommandIcon from "@/assets/icons/Command";
import PhoneCallIcon from "@/assets/icons/PhoneCall";
import LockIcon from "@/assets/icons/Lock";
import SettingIcon from "@/assets/icons/Setting";
import PersonIcon from "@/assets/icons/Person";
import ApplicationRoutes from "@/config/routes";
import LabIcon from "@/assets/icons/Lab";
import LogoutIcon from "@/assets/icons/Logout";
import TrashIcon from "@/assets/icons/Trash";
import { Href } from "expo-router";

interface IAccountSettingsData {
  title: string;
  data: {
    title: string;
    description: string;
    icon: any;
    link?: Href;
  }[];
}
export const accountSettingsData: IAccountSettingsData[] = [
  {
    title: "ACCOUNT",
    data: [
      {
        title: "Profile",
        description: "Update Profile information",
        icon: PersonIcon,
        link: ApplicationRoutes.SETTINGS.PROFILE,
      },
      // {
      //   title: "Emergency Contact",
      //   description: "Add Emergency Contact here",
      //   link: ApplicationRoutes.SETTINGS.EMERGENCY_CONTACT,
      //   icon: PhoneCallIcon,
      // },
      // {
      //   title: "HMO Provider",
      //   description: "HMO Provider",
      //   link: ApplicationRoutes.SETTINGS.HMO_PROVIDER,
      //   icon: CommandIcon,
      // },
      // {
      //   title: "Vitals",
      //   description: "Update your Vitals here",
      //   link: ApplicationRoutes.SETTINGS.VITALS,
      //   icon: CommandIcon,
      // },
    ],
  },

  {
    title: "SECURITY AND SETTINGS",
    data: [
      {
        title: "Change Password",
        description: "Update Password here",
        link: ApplicationRoutes.SETTINGS.CHANGE_PASSWORD,
        icon: LockIcon,
      },
      {
        title: "Manage Settings",
        description: "Set up Notifications and Authentication here",
        icon: SettingIcon,
        link: ApplicationRoutes.SETTINGS.MANAGE_SETTINGS,
      },
    ],
  },

  // {
  //   title: "HISTORY",
  //   data: [
  //     {
  //       title: "Lab History",
  //       description: "View details of your lab tests",
  //       link: ApplicationRoutes.SETTINGS.LAB_HISTORY,
  //       icon: LabIcon,
  //     },
  //     {
  //       title: "Prescription History",
  //       description: "Access records of your prescribed medications",
  //       link: ApplicationRoutes.SETTINGS.PRESCRIPTION_HISTORY,
  //       icon: PhoneCallIcon,
  //     },
  //   ],
  // },

  {
    title: "OTHER",
    data: [
      {
        title: "Feedback",
        description: "Give your feedback",
        icon: LogoutIcon,
      },
      {
        title: "About CareKonnect",
        description: "Learn more about the app.",
        link: ApplicationRoutes.SETTINGS.CHECK_APP_UPDATE,
        icon: LogoutIcon,
      },
      {
        title: "Log Out",
        description: "Log out of your account",
        icon: LogoutIcon,
      },
      {
        title: "Delete Account",
        description: "Permanently Delete your account",
        icon: TrashIcon,
      },
    ],
  },
];
