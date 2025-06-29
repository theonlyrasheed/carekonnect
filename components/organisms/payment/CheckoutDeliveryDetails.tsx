import React from 'react'
import ScreenSection from '@/components/global/ScreenSection'
import { Colors } from '@/constants/Colors'
import DeliveryCustomerDetails from '@/components/molecules/Payment/DeliveryCustomerDetails'
import DeliveryCostDetails from '@/components/molecules/Payment/DeliveryCostDetails'
import { formatFee } from '@/utils/currency'
import ApplicationRoutes from '@/config/routes'

export type CheckoutDeliveryDetailsProps = {
  showEditButton?: boolean,
  name: string
  phoneNumber: string
  address: string
  logisticsCompany?: string
  subTotal: number
  deliveryFee: number
}

const CheckoutDeliveryDetails = ({
  showEditButton = true,
  name,
  phoneNumber,
  address,
  logisticsCompany,
  subTotal,
  deliveryFee
}: CheckoutDeliveryDetailsProps) => {

  const customerDetails = [
    {
      label: "Name",
      value: name,
    },
    {
      label: "Address",
      value: address,
    },
    {
      label: "Phonenumber",
      value: phoneNumber,
    },
    // {
    //   label: "Logistics",
    //   value: logisticsCompany,
    // },
  ]

  const costDetails = [
    {
      label: "Sub Total",
      value: formatFee(subTotal),
    },
    {
      label: "Delivery Fee",
      value: formatFee(deliveryFee),
    },
    {
      label: "Total",
      value: formatFee(Number(subTotal) + Number(deliveryFee)),
    },
  ]
  return (
    <ScreenSection
    sectionTitle='Delivery Details'
    link={showEditButton ? {
        text: 'Edit',
        href: ApplicationRoutes.CART.CHECKOUT.MEDICINE.CHECKOUT_DETAILS,
        params: {name, phonenumber: phoneNumber, address},
        previous: true
    }: undefined}
    titleStyles={{color: Colors.GREEN.ELEVEN, fontWeight: '600'}}
    >
      <DeliveryCustomerDetails items={customerDetails}/>
      <DeliveryCostDetails items={costDetails}/>
    </ScreenSection>
  )
}

export default CheckoutDeliveryDetails