import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import Input from '@/components/global/Inputs/TextInput'
import { Controller, useForm } from 'react-hook-form'
import FormWrapper from '@/components/atoms/FormWrapper'
import SelectInput from '@/components/global/Inputs/SelectInput'
import { Colors } from '@/constants/Colors'
import TextStyles from '@/constants/TextStyles'
import Button from '@/components/global/Button'
import { router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const EmergencyForm = () => {
    const {
        control,
        handleSubmit,
        formState: {errors}
    } = useForm();
    const [emergencyType, setEmergencyType] = useState<string | null>(null)

    const onSubmit = (data:any) => {
        router.push(ApplicationRoutes.HOSPITALS.EMERGENCY.EMERGENCY_SUCCESS)
    }
  return (
    <FormWrapper>
        <View style={styles.container}>
            <View>
                <Controller
                control={control}
                rules={{}}
                render={({ field }) => (
                    <SelectInput
                    label="Emergency Type"
                    options={[
                        {label: "Option A", value: "Blahh"},
                        {label: "Option B", value: "Some Company"},
                        {label: "Option C", value: "Some Company"},
                    ]}
                    placeholder="Select an option"
                    value={emergencyType as string}
                    onSelect={(value:string|number) => {
                        setEmergencyType(value as string);
                        field.onChange(value);
                    }}
                    error={errors.provider?.message as string}
                    />
                )}
                name="emergency_type"
                />

                <Controller
                control={control}
                rules={{}}
                name={"current_location"}
                render={({
                    field: { value, onChange, onBlur },
                    fieldState: { error },
                }) => (
                    <Input
                    name={
                        "current_location"
                    }
                    type="text"
                    placeholder="Enter your location"
                    keyboardType="default"
                    label="Current location"
                    onChangeText={onChange}
                    value={value}
                    onBlur={onBlur}
                    error={error?.message}
                    hideIcon
                />
                )}
                />

                <Pressable style={{marginTop: 10, marginBottom: 25}}>
                    <Text style={styles.allowText}>
                        Allow app to access location
                    </Text>
                </Pressable>

                <Controller
                control={control}
                rules={{}}
                name={"current_location"}
                render={({
                    field: { value, onChange, onBlur },
                    fieldState: { error },
                }) => (
                    <Input
                    name={
                        "Description (optional)"
                    }
                    type="text"
                    placeholder="Give more details about the emergency"
                    keyboardType="default"
                    label="Current location"
                    onChangeText={onChange}
                    value={value}
                    onBlur={onBlur}
                    error={error?.message}
                    hideIcon
                    />
                )}
                />
            </View>

            <Button
            text="Submit Emergency"
            extraStyles={{marginTop: 100}}
            onPress={handleSubmit(onSubmit)}
            />
        </View>
    </FormWrapper>
  )
}

export default EmergencyForm

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    allowText: {
        ...TextStyles.BODY.SM,
        color: Colors.GREEN.ELEVEN,
        textDecorationLine: 'underline'
    }
})