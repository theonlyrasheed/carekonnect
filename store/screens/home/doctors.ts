import EyeGlassIcon from "@/assets/icons/EyeGlass";
import StethoscopeIcon from "@/assets/icons/Stethoscope";
import ToothIcon from "@/assets/icons/Tooth";
import { IDoctor, ISpecialty } from "@/interfaces/doctors";

export const doctors: IDoctor[] = [
  {
    id: 1,
    name: "Dr Johnson Awe",
    specialization: "Neurologist",
    starRating: 4.5,
    distance: 1.5,
    imageSource: require("@/assets/images/home/surgeon.jpeg"),
  },
  {
    id: 2,
    name: "Dr Johnson Awe",
    specialization: "Neurologist",
    starRating: 4.5,
    distance: 1.5,
    imageSource: require("@/assets/images/home/surgeon.jpeg"),
  },
  {
    id: 3,
    name: "Dr Johnson Awe",
    specialization: "Neurologist",
    starRating: 4.5,
    distance: 1.5,
    imageSource: require("@/assets/images/home/surgeon.jpeg"),
  },
  {
    id: 4,
    name: "Dr Johnson Awe",
    specialization: "Neurologist",
    starRating: 4.5,
    distance: 1.5,
    imageSource: require("@/assets/images/home/surgeon.jpeg"),
  },
  {
    id: 5,
    name: "Dr Johnson Awe",
    specialization: "Neurologist",
    starRating: 4.5,
    distance: 1.5,
    imageSource: require("@/assets/images/home/surgeon.jpeg"),
  },
  {
    id: 6,
    name: "Dr Johnson Awe",
    specialization: "Neurologist",
    starRating: 4.5,
    distance: 1.5,
    imageSource: require("@/assets/images/home/surgeon.jpeg"),
  },
  {
    id: 7,
    name: "Dr Johnson Awe",
    specialization: "Neurologist",
    starRating: 4.5,
    distance: 1.5,
    imageSource: require("@/assets/images/home/surgeon.jpeg"),
  },
  {
    id: 8,
    name: "Dr Johnson Awe",
    specialization: "Neurologist",
    starRating: 4.5,
    distance: 1.5,
    imageSource: require("@/assets/images/home/surgeon.jpeg"),
  },
];

export const specialties: ISpecialty[] = [
  { id: 1, specialty: "General", icon: StethoscopeIcon },
  { id: 2, specialty: "Dentist", icon: ToothIcon },
  { id: 3, specialty: "Optician", icon: EyeGlassIcon },
  { id: 4, specialty: "Psychiatrist", icon: ToothIcon },
  { id: 5, specialty: "General", icon: StethoscopeIcon },
  { id: 6, specialty: "Dentist", icon: ToothIcon },
  { id: 7, specialty: "Optician", icon: EyeGlassIcon },
  { id: 8, specialty: "Psychiatrist", icon: ToothIcon },
  { id: 9, specialty: "General", icon: StethoscopeIcon },
  { id: 10, specialty: "Dentist", icon: ToothIcon },
  { id: 11, specialty: "Optician", icon: EyeGlassIcon },
  { id: 12, specialty: "Psychiatrist", icon: ToothIcon },
  { id: 13, specialty: "General", icon: StethoscopeIcon },
  { id: 14, specialty: "Dentist", icon: ToothIcon },
  { id: 15, specialty: "Optician", icon: EyeGlassIcon },
  { id: 16, specialty: "Psychiatrist", icon: ToothIcon },
];

export const doctorsReviews = [
  {
    comment:
      "Dr. Smith was incredibly attentive and explained everything clearly. I felt very comfortable during the consultation.",
    author: "James T",
    rating: 4,
    duration: "2 days ago",
  },
  {
    comment:
      "I had a wonderful experience with Dr. Johnson. She was thorough, compassionate, and took the time to answer all my questions.",
    author: "Sarah L",
    rating: 5,
    duration: "1 week ago",
  },
  {
    comment:
      "Dr. Brown provided excellent care during my visit. The staff was friendly, and the office was clean and professional.",
    author: "Chris W",
    rating: 5,
    duration: "3 days ago",
  },
  {
    comment:
      "The doctor was great, but I had to wait quite a while before my appointment. The service could be more punctual.",
    author: "Emily J",
    rating: 3,
    duration: "5 days ago",
  },
  {
    comment:
      "I had a fantastic experience with Dr. Lee. She was knowledgeable and helped me understand my treatment options.",
    author: "Michael R",
    rating: 5,
    duration: "4 days ago",
  },
  {
    comment:
      "Dr. Green was fine, but I felt rushed during my visit. I would have appreciated more time to discuss my concerns.",
    author: "Linda K",
    rating: 3,
    duration: "1 week ago",
  },
];

export const doctorServices = [
  { id: 1, service: "Infectious Disease Testing (Malaria, Typhoid, HIV)" },
  { id: 2, service: "Hormone and Fertility Testing" },
  { id: 3, service: "Routine and Specialized Urine Testing" },
  { id: 4, service: "Diabetes and Hypertension Screening" },
  { id: 5, service: "Radiology and Imaging (CT Scan, MRI, Ultrasound)" },
  { id: 6, service: "Routine Blood Testing (CBC, Liver Function Tests)" },
  { id: 7, service: "Cardiovascular Screening" },
  { id: 8, service: "Pre-employment and Routine Checkups" },
];
