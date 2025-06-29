import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import FormWrapper from '@/components/atoms/FormWrapper'
import { Colors } from '@/constants/Colors'
import TextStyles from '@/constants/TextStyles'
import { uploadPrescriptionQuestions } from '@/store/hospital/pharmacy/upload-prescription'
import DynamicField from '@/components/global/Inputs'
import { useForm, Controller } from 'react-hook-form'
import uploadPrescriptionSchema from '@/schemas/hospital/pharmacy/upload-prescription'
import AntDesign from '@expo/vector-icons/AntDesign';
import Button from '@/components/global/Button'
import { router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const UploadPrescriptionTemplate = () => {
    const {
        control,
        handleSubmit
    } = useForm();

    const onSubmit = (data:any) => {
        router.push(ApplicationRoutes.HOSPITALS.PHARMACY.MY_PRESCRIPTION)
    }

  return (
    <FormWrapper>
        <View style={{gap: 20}}>
            <Text style={styles.formDescriptionText}>
                Keep your prescriptions safe and accessible with a quick upload
            </Text>

            <View style={styles.formContainer}>
                {
                    uploadPrescriptionQuestions?.map((question, i) => {
                        return(
                            <Controller
                            key={i}
                            control={control}
                            rules={
                                uploadPrescriptionSchema?.[
                                question.key as keyof typeof uploadPrescriptionSchema
                            ]
                            }
                            name={question.key as keyof typeof uploadPrescriptionSchema}
                            render={({
                            field: { value, onChange, onBlur },
                            fieldState: { error },
                            }) => (
                                <DynamicField
                                    name={
                                    question.key as keyof typeof uploadPrescriptionSchema
                                    }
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
                            )}
                            />
                        )
                    })
                }
            </View>

            <View style={styles.addMoreBtnContainer}>
                <Pressable
                onPress={() => {}}
                style={styles.addMoreBtn}>
                    <AntDesign name="plus" size={24} color={Colors.GREEN.ELEVEN} />
                    <Text style={styles.addMoreText}>
                        Add More
                    </Text>
                </Pressable>
            </View>

            <Button
            text="Add Medication"
            extraStyles={{marginTop: 100}}
            onPress={handleSubmit(onSubmit)}
            />
        </View>
    </FormWrapper>
  )
}

export default UploadPrescriptionTemplate

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingBottom: 100,
    },
    formDescriptionText: {
        ...TextStyles.BODY.MD,
        color: Colors.GREEN.ELEVEN,
    },
    formContainer: {
        width: '100%',
        gap:20
    },
    addMoreBtnContainer: {
        width: '100%',
        alignItems: 'flex-end'
    },
    addMoreBtn: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10
    },
    addMoreText: {
        ...TextStyles.BODY.LG,
        color: Colors.GREEN.ELEVEN
    }
})