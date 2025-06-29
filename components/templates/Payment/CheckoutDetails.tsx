import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import checkoutQuestions from '@/store/screens/appointments/checkout-details'
import { Controller, useForm } from 'react-hook-form'
import DynamicField from '@/components/global/Inputs'
import checkoutDetailsValidationSchema, { logisticsCompanyValidationSchema } from '@/schemas/payment.ts/checkout-details'
import Button from '@/components/global/Button'
import { RelativePathString, router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'
import SelectInput from "@/components/global/Inputs/SelectInput";
import { FontAwesome } from '@expo/vector-icons'
import { Colors } from 'react-native/Libraries/NewAppScreen'
import Ionicons from "@expo/vector-icons/Ionicons";
import TwoOptionSelectInputProps from "@/components/global/Inputs/TwoOptionSelectInput"
import toast from '@/libs/toast'
import Toast from 'react-native-toast-message'
import { address } from '@/constants/defaultValueDataMap'
import { ICartCheckoutPayload } from '@/interfaces/cart'
import { cartCheckout } from '@/services/cart.service'
import { getLocation } from '@/store/location'
import { useMutation } from '@tanstack/react-query'
import { date } from 'zod'

const CheckoutDetailsTemplate = ({nextUrl}: {
  nextUrl?: RelativePathString
}) => {
    const questions = checkoutQuestions()
    // const [selectedCompany, setSelectedCompany] = useState("")
    const [deliveryType, setDeliveryType] = useState<string>("Home Delivery");

    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm()

  const checkoutMutation = useMutation({
    mutationKey: ['cart-checkout'],
    mutationFn: (payload: ICartCheckoutPayload) => {
      // console.log("payload: ", payload)
      return cartCheckout(payload)
    },
    onSuccess: (res: any) => {
      console.log("checkout res: ", res)
      if(!res?.userId) {
        toast.error("Failed to start checkout process")
        return
      }
      router.push({
        pathname: nextUrl ?? ApplicationRoutes.LAB_TESTS.CHECKOUT.REVIEW_CHECKOUT_DETAILS,
        params: res
      })
    },
    onError: (err) => {
      console.log("err: ", err)
    }
  })

    const onSubmit = async(data: any) => {
      // console.log("checkout details: ", data)
      // if(!data.logistics_company) {
      //   toast.error( "Logistics company is required")
      // }
      data.deliveryType = deliveryType == "Home Delivery" ? "home" : "pick up"
      const location = await getLocation()
      checkoutMutation.mutate({
        ...data,
        phoneNumber: data?.phonenumber,
        latitude: location?.latitude as number,
        longitude: location?.longitude as number,
      })
    }

  return (
    <View style={styles.container}>
      <TwoOptionSelectInputProps
      options={["Home Delivery", "Pick up"]}
      selectedOption={deliveryType}
      setSelectedOption={setDeliveryType}
      />
      <View style={{gap: 24, width: '100%'}}>
        {
            questions?.map((question, i) => (
            <Controller
            key={i}
            control={control}
            rules={checkoutDetailsValidationSchema?.[question.key as keyof typeof checkoutDetailsValidationSchema]}
            name={question.key as keyof typeof checkoutDetailsValidationSchema}
            render={({field: { value, onChange, onBlur }, fieldState: {error}}) => 
                <DynamicField
                name={question.key as keyof typeof checkoutDetailsValidationSchema}
                type={question.type}
                placeholder={question.placeholder}
                keyboardType={question.keyboardType ?? "default"}
                label={question.label}
                onChangeText={onChange}
                value={value}
                onBlur={onBlur}
                showIcon={question?.showIcon}
                error={error?.message}
                secure={false}
                />
            }
            />
            ))
        }

        {/* <Controller
        control={control}
        rules={logisticsCompanyValidationSchema?.["logistics_company" as keyof typeof logisticsCompanyValidationSchema]}
        render={({ field }) => (
          <SelectInput
            label="Select Logistic Company"
            options={[
              {label: "Some company", value: "Some Company"},
              {label: "Some company", value: "Some Company"},
              {label: "Some company", value: "Some Company"},
            ]}
            placeholder="Company"
            value={selectedCompany}
            beforeIcon={
              <Ionicons name="car-outline" size={24} color={Colors.light.text} />
            }
            onSelect={(value:string|number) => {
              setSelectedCompany(value as string);
              field.onChange(value);
            }}
            error={errors.provider?.message as string}
          />
        )}
        name="logistics_company"
        /> */}
      </View>

      <Button
      text="Review Details"
      extraStyles={{marginTop: 100}}
      onPress={handleSubmit(onSubmit)}
      loading={isSubmitting}
      />
    </View>
  )
}

export default CheckoutDetailsTemplate

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingHorizontal: 20,
        gap: 10,
        paddingBottom: 100
    }
})