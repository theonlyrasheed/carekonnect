import BankIcon from "@/assets/icons/Bank";
import CreditCardIcon from "@/assets/icons/CreditCard";

export const paymentOptions = [
  // {
  //   title: "Credit Card",
  //   description: "Pay with MasterCard, Visa or Verve",
  //   description2: "Mastercard ****1234",
  //   svg: CreditCardIcon,
  //   pathFill: "#446832",
  //   value: "credit_card",
  // },
  {
    title: "Paystack",
    description: "Pay using Paystack",
    description2: "",
    svg: BankIcon,
    pathFill: "",
    value: "paystack",
  },
  {
    title: "Wallet",
    description: "Pay directly from your wallet",
    description2: "",
    svg: CreditCardIcon,
    pathFill: "#446832",
    value: "wallet",
  },
  {
    title: "HMO Provider",
    description: "Reliance HMO",
    description2: "Red Beryl Lite Individual",
    svg: CreditCardIcon,
    pathFill: "#446832",
    value: "hmo_provider",
  },
  // {
  //   title: "Internet Banking",
  //   description: "Pay directly from your bank account",
  //   description2: "",
  //   svg: BankIcon,
  //   pathFill: "",
  //   value: "internet_banking",
  // },

];
