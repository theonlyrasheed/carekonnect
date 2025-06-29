import BriefcaseCrossIcon from '@/assets/icons/BriefcaseCross'
import HospitalIcon from '@/assets/icons/Hospital'
import ApplicationRoutes from '@/config/routes'

export const appointmentBookingOptions = [
    {
        title: "Book an Appointment with a Doctor",
        description: "Schedule a one-on-one consultation",
        href: ApplicationRoutes.DOCTORS.INDEX,
        iconSvg: <BriefcaseCrossIcon/>
    },
    {
        title: "Book an Appointment with a Hospital",
        description: "Schedule a visit to a Hospital",
        href: ApplicationRoutes.HOSPITALS.INDEX,
        iconSvg: <HospitalIcon/>
    },
    {
        title: "Book an Appointment with a Pharmacy",
        description: "Schedule a visit to a Pharmacy",
        href: ApplicationRoutes.PHARMACIES.INDEX,
        iconSvg: <HospitalIcon/>
    },
    {
        title: "Book an Appointment with a Laboratory",
        description: "Schedule a visit to a Lab",
        href: ApplicationRoutes.LABS.INDEX,
        iconSvg: <HospitalIcon/>
    },
]