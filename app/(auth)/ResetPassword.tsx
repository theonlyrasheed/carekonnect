import { StyleSheet, Text, View, ScrollView } from 'react-native'
import React, { useState } from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import TextStyles from '@/constants/TextStyles'
import AuthQuestions from '@/store/auth'
import DynamicField from '@/components/global/Inputs'
import { Link, RelativePathString, router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'
import { Colors } from '@/constants/Colors'
import Button from '@/components/global/Button'
import HeadingAndDescription from '@/components/molecules/auth/HeadingAndDescription'
import { useForm, Controller } from "react-hook-form"
import resetPasswordValidationSchema from '@/schemas/auth/reset-password'
import FullScreenLoader from '@/components/global/Loader/FullScreenLoader'
import onboardingService from '@/services/onboarding.service'
import { useOnboardingStore } from '@/store/zustand/onboarding.zustand'

const ResetPassword = () => {
  const [isLoading, setisLoading] = useState(false)
  const questions = AuthQuestions.resetPassword
  const currentUserEmail = useOnboardingStore(state => state.currentUserEmail)

  const {
    control,
    handleSubmit,
  } = useForm({
    defaultValues: {
      otp: "",
      newPassword: "",
      confirmPassword: "",
    },
    mode: 'onChange',
    reValidateMode: 'onChange'
  })
  
  const onSubmit = async(data: any) => {
    try {
    setisLoading(true)
    const payload = {
      email: currentUserEmail as string,
      otp: data?.otp,
      newPassword: data?.newPassword
    }
    const res = await onboardingService.resetPassword(payload)
    if (res && res == "success") {
      setisLoading(false)
      router.dismissTo(ApplicationRoutes.AUTH.ACCOUNT_RECOVERY.SUCCESS as RelativePathString)
    }
    } catch(error){

    }
    finally {
      setisLoading(false)
    }
  }

  if(isLoading) {
    return(
      <FullScreenLoader heading='Got this! Please hold on...'/>
    )
  }

  return (
    <CustomSafeArea>
        <ScrollView>
            <View style={styles.container}>
                <HeadingAndDescription
                heading='Lets recover your account!'
                description="Please provide us with a new password for your account"
                />
                  <View style={{gap: 36, alignItems: 'center', width: '100%', justifyContent: 'space-between', height: 500}}>
                      <View style={{gap: 24, width: '100%'}}>
                        {
                          questions?.map((question, i) => (
                            <Controller
                            key={i}
                            control={control}
                            rules={resetPasswordValidationSchema?.[question.key as keyof typeof resetPasswordValidationSchema]}
                            name={question.key as keyof typeof resetPasswordValidationSchema}
                            render={({field: { value, onChange, onBlur }, fieldState: {error}}) => 
                              <DynamicField
                              name={question.key as keyof typeof resetPasswordValidationSchema}
                              type={question.type}
                              placeholder={question.placeholder}
                              keyboardType={question.keyboardType ?? "default"}
                              label={question.label}
                              onChangeText={onChange}
                              value={value}
                              onBlur={onBlur}
                              showIcon={question?.showIcon}
                              error={error?.message}
                              secure={question.secure ?? false}
                              />
                            }
                            />
                          ))
                        }
                      </View>

                    <View style={{gap: 12, marginBottom: 23, width: '100%'}}>
                      <View>
                        <Text style={{
                          ...TextStyles.BODY.SM,
                          textAlign: 'center'
                        }}>
                        You don't have an account? <Link href={ApplicationRoutes.AUTH.SIGNUP as RelativePathString} style={{color: Colors.GREEN.SEVEN}}>Sign up here</Link>
                        </Text>
                      </View>

                      <Button
                      text="Continue"
                      backgroundColor="#446832"
                      hoverColor={Colors.GREEN.SIX}
                      onPress={handleSubmit(onSubmit)}
                      extraStyles={{width: '100%'}}
                      loading={isLoading}
                      />
                    </View>
                  </View>
            </View>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default ResetPassword

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 23,
    gap: 36
  }
})