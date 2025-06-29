import { StyleSheet, Text, View, ScrollView } from 'react-native'
import React, { useState } from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import TextStyles from '@/constants/TextStyles'
import AuthQuestions from '@/store/auth'
import DynamicField from '@/components/global/Inputs'
import { Href, Link, RelativePathString, router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'
import { Colors } from '@/constants/Colors'
import Button from '@/components/global/Button'
import HeadingAndDescription from '@/components/molecules/auth/HeadingAndDescription'
import { useForm, Controller } from "react-hook-form"
import signUpValidationSchema from '@/schemas/auth/sign-up'
import onboardingService from '@/services/onboarding.service'
import { useOnboardingStore } from '@/store/zustand/onboarding.zustand'

const ForgotPassword = () => {
  const questions = AuthQuestions.forgotPassword
  const [loading, setLoading] = useState<boolean>(false)
  const updateCurrentUserEmail = useOnboardingStore(state => state.updateCurrentUserEmail)

  const {
    control,
    handleSubmit,
  } = useForm()
  
  const onSubmit = async(data: any) => {
    try {

    setLoading(true)
    const res = await onboardingService.triggerForgotPassword(data)
    if (res && res == "success") {
      updateCurrentUserEmail(data?.email)
      setLoading(false)
      router.push(ApplicationRoutes.AUTH.ACCOUNT_RECOVERY.RESET_PASSWORD as RelativePathString)
    }
    setLoading(false)
    } catch (error) {
      setLoading(false)
    }
  }

  return (
    <CustomSafeArea>
        <ScrollView>
            <View style={styles.container}>
                <HeadingAndDescription
                heading='Lets recover your account!'
                description="We will send an email verification code to your email for confirmation"
                />
                  <View style={{gap: 36, alignItems: 'center', width: '100%', justifyContent: 'space-between', height: 500}}>
                      <View style={{gap: 24, width: '100%'}}>
                        {
                          questions?.map((question, i) => (
                            <Controller
                            key={i}
                            control={control}
                            rules={signUpValidationSchema?.[question.key as keyof typeof signUpValidationSchema]}
                            name={question.key as keyof typeof signUpValidationSchema}
                            render={({field: { value, onChange, onBlur }, fieldState: {error}}) => 
                              <DynamicField
                              name={question.key as keyof typeof signUpValidationSchema}
                              type={question.type}
                              placeholder={question.placeholder}
                              keyboardType={question.keyboardType ?? "default"}
                              label={question.label}
                              onChangeText={onChange}
                              value={value}
                              onBlur={onBlur}
                              showIcon={question?.showIcon}
                              error={error?.message}
                              />
                            }
                            />
                          ))
                        }
                      </View>

                    <View style={{gap: 12, marginBottom: 23, width: '100%'}}>
                      <View>
                        <Text style={{
                          ...TextStyles.BODY.MD,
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
                      loading={loading}
                      />
                    </View>
                  </View>
            </View>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default ForgotPassword

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 23,
    gap: 36
  }
})