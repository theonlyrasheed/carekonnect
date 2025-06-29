import { StyleSheet, Text, View, ImageSourcePropType, Image, ViewStyle, Pressable } from 'react-native'
import React, { useState } from 'react'
import TextStyles from '@/constants/TextStyles'
import { Colors } from '@/constants/Colors'
import { Float } from 'react-native/Libraries/Types/CodegenTypes';
import Entypo from '@expo/vector-icons/Entypo';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AddToCartButton from './AddToCartButton';
import { Href, RelativePathString, router } from 'expo-router';
import { Link } from 'expo-router';
import StarRatingAndDistance from '../StarRatingAndDistance';
import BookTestButton from '@/components/atoms/LabTests/BookTestButton';
import ApplicationRoutes from '@/config/routes';
import AddToCartAndCancelBtn from '@/components/atoms/Hospital/Pharmacy/AddToCartAndCancelBtn';
import InfoButton from '@/components/atoms/Hospital/Pharmacy/CardInfoButton';
import { ICartPayload } from '@/interfaces/cart';
import AddDrugToCartModal from './SelectQuantityAndDosageModal';
import { IDose } from '@/interfaces/pharmacy';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addToCart } from '@/services/cart.service';
import toast from '@/libs/toast';
import Button from '../Button';

interface AddToCartCardProps {
    imageSource?: ImageSourcePropType
    title: string
    description: string
    distance?: Float | number
    starRating?: Float | number
    price?: Float | number
    href: Href
    type: 'drug' | 'test' | 'pending' | 'info'
    buttonStyle?: ViewStyle
    date?: string
    id?: string
    onCancel?: () => void
    onAdd?: (arg0?: ICartPayload) => void
    doses?: IDose[]
    inventoryId?: string
    pharmacyId?: string
}

const AddToCartCard = ({
    imageSource,
    title,
    description,
    distance,
    starRating,
    price,
    href,
    type,
    buttonStyle,
    date,
    id,
    onCancel,
    onAdd,
    doses,
    inventoryId,
    pharmacyId
}: AddToCartCardProps) => {
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
    const queryClient = useQueryClient()

    const renderButtonAccordingToCardType = () => {
        switch (type) {
            case "drug":
                return (
                    <AddToCartButton
                    onAddToCart={() => setIsModalOpen(true)}
                    href={ApplicationRoutes.CART.MEDICINE as RelativePathString}
                    wrapperStyle={buttonStyle}
                    disabled={doses?.length == 0}
                    />
                )
            
            case "test":
                return (
                    <BookTestButton
                    href={ApplicationRoutes.LAB_TESTS.BOOK_TEST as RelativePathString}
                    />
                )

            case "pending":
                return (
                    <AddToCartAndCancelBtn
                    onCancel={onCancel as () => void}
                    onAdd={onAdd as () => void}
                    buttonStyle={buttonStyle as ViewStyle}
                    />
                )

            default:
                return (
                    <InfoButton
                    wrapperStyle={buttonStyle as ViewStyle}
                    onPress={() => router.push(href)}
                    />
                );
        }
    }

    const drugCartMutation = useMutation({
        mutationKey: ["medicine-cart"],
        mutationFn: (payload: ICartPayload) => {
            const res = addToCart(payload)
            return res
        },
        onSuccess: (res: any) => {
            if(res && res?.items) {
                toast.success("Drug added to cart")
                queryClient.invalidateQueries({queryKey: ["medicine-cart"]})
                return
            }

            toast.error("Failed to add drug to cart")
        },
        onError: (err: any) => {
            console.log("err: ", err)
            toast.error(err?.message)
        }
    })

    const handleAddDrugToCart = (inventoryDoseId: string, quantity: number) => {
        drugCartMutation.mutate({
            inventoryId: inventoryId as string,
            quantity,
            inventoryDoseId
        })
    }

    const goToDrugScreen = () => {
        router.push({
            pathname: href as RelativePathString,
            params: {
                inventoryId,
            }
        })
    }

  return (
    <View style={{
        backgroundColor: "#ffffff",
        alignItems: "flex-start",
        paddingVertical: 14,
        paddingHorizontal: 11,
        }}>
        {
            date && id ? (
                <View style={styles.dateAndIdContainer}>
                    <Text style={styles.dateIDText}>
                        {date}
                    </Text>

                    <Text style={styles.dateIDText}>.</Text>

                    <Text style={styles.dateIDText}>
                        ID: {id}
                    </Text>
                </View>
            ) : null
        }
        <Pressable onPress={goToDrugScreen}>
            <View style={styles.container}>
                {
                    imageSource && (
                        <View style={styles.imageContainer}>
                            <Image
                            source={imageSource}
                            style={styles.image}
                            />
                        </View>
                    )
                }

                <View style={styles.infoContainer}>
                    <View style={styles.textContainer}>
                        <Text style={styles.title}>
                            {title}
                        </Text>
                        <Text style={styles.description}>
                            {description}
                        </Text>
                    </View>

                    {
                        !starRating && !distance ?
                        null
                        :
                        <StarRatingAndDistance
                        starRating={starRating as number}
                        distance={distance as number}
                        />
                    }
                    
                    {renderButtonAccordingToCardType()}
                </View>
            </View>
        </Pressable>

        {
            type == "drug" &&
            <AddDrugToCartModal
            visible={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            doses={doses as IDose[]}
            onAddToCart={handleAddDrugToCart}
            />
        }
    </View>
  )
}

export default AddToCartCard

const styles = StyleSheet.create({
    container: {
        width: '100%',
        backgroundColor: "#ffffff",
        minHeight: 139,
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: 5,
    },
    dateAndIdContainer: {
        gap: 10,
        flexDirection: 'row',
        justifyContent: "flex-start"
    },
    dateIDText: {
        ...TextStyles.BODY.MD,
        fontWeight: '700'
    },
    imageContainer: {
        backgroundColor: "#F2F4F7",
        width: '25%',
        height: 107,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center'
    },
    image: {
        width: 57,
        height: 79
    },
    infoContainer: {
        gap: 12,
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        minWidth: '73%',
        flex: 1
    },
    textContainer: {
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        width: '100%',
    },
    title: {
        ...TextStyles.BODY.LG,
        fontWeight: '700',
        lineHeight: 26
    },
    description: {
        fontSize: 10,
        fontWeight: '500',
        lineHeight: 18
    },
    ratingsAndAmountContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%'
    },
    ratingAndDistanceContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12
    },
    iconAndFigureContainer: {
        gap: 2,
        height: 14,
        flexDirection: 'row',
        justifyContent: 'flex-start'
    },
    distanceAndRatingText: {
        ...TextStyles.BODY.SM,
        fontSize: 10
    },
    price: {
        ...TextStyles.BODY.XL,
        color: Colors.GREEN.ELEVEN,
        fontWeight: '700'
    }
})