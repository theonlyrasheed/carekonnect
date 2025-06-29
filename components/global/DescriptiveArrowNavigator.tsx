import { StyleSheet, Text, View, TouchableOpacity, Pressable } from 'react-native'
import React, { ReactNode } from 'react'
import TextStyles from '@/constants/TextStyles'
import { router, RelativePathString } from 'expo-router'
import AntDesign from '@expo/vector-icons/AntDesign';
import { Colors } from '@/constants/Colors';

const DescriptiveArrowNavigator = ({
    iconSvg,
    title,
    description,
    href,
    titleStyles,
    descriptionStyles,
    arrowColor,
    containerStyles
}: {
    iconSvg?: ReactNode
    title: string
    description?: string | null
    href?: RelativePathString
    titleStyles?: object
    descriptionStyles?: object
    arrowColor?: string
    containerStyles?: object
}) => {
  return (
    <View style={[styles.container, containerStyles]}>
        <View style={styles.iconAndTextContainer}>
            {
                iconSvg && (
                    <View style={styles.iconContainer}>
                        {iconSvg}
                    </View>
                )
            }
            <View style={styles.textContainer}>
                <Text style={[styles.title, titleStyles]}>{title}</Text>
                {description && <Text style={[styles.description, descriptionStyles]}>{description}</Text>}
            </View>
        </View>

        {href && <Pressable style={styles.button} onPress={() => router.replace(href)}>
            <AntDesign name="caretright" size={10} color={arrowColor ? arrowColor : Colors.OTHERS.SUGAR_PINE} />
        </Pressable>}
    </View>
  )
}

export default DescriptiveArrowNavigator

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8
    },
    iconAndTextContainer: {
        gap: 15,
        flexDirection: 'row',
        justifyContent: "flex-start",
        alignItems: "center"
    },
    iconContainer: {
        height: 32,
        width: 32,
        borderRadius: 50,
        backgroundColor: Colors.OTHERS.GREAT_JOY,
        justifyContent: "center",
        alignItems: 'center'
    },
    textContainer: {

    },
    title: {
        ...TextStyles.BODY.MD,
        fontWeight: '700',
    },
    description: {
        ...TextStyles.BODY.SM,
        fontWeight: '400',
    },
    button: {
        height: 24,
        width: 24,
        justifyContent: 'center',
        alignItems: 'center',
    }
})