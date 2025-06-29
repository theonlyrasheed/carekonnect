import { Animated, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors } from '@/constants/Colors'

const GroupCategoriesSkeleton = ({
    num = 4
}: {
    num?: number
}) => {
    return(
        <View style={styles.groupContainer}>
            {
                Array.from({length: num})?.map((num, i) => (
                    <SingleCategoriesSkeleton duration={500*(i+1)} key={i}/>
                ))
            }
        </View>
    )
}
export const SingleCategoriesSkeleton = ({ duration}: { duration?: number }) => {
    const fadeAnim = React.useRef(new Animated.Value(0)).current; // Initial value for opacity: 0
  
    React.useEffect(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(fadeAnim, {
            toValue: 1, // Fade in
            duration: duration || 1000, // 1 second
            useNativeDriver: true,
          }),
          Animated.timing(fadeAnim, {
            toValue: 0, // Fade out
            duration: duration || 1000, // 1 second
            useNativeDriver: true,
          }),
        ])
      ).start();
    }, [fadeAnim]);
  
    return (
      <View style={styles.container}>
        <Animated.View style={[styles.background, { opacity: fadeAnim }]} />
        <Animated.View style={[styles.title, { opacity: fadeAnim }]} />
      </View>
    );
  };
  
export default GroupCategoriesSkeleton

const styles = StyleSheet.create({
    groupContainer: {
        flexDirection: 'row',
        justifyContent: "flex-start",
        alignItems: "center",
        gap: 35,
        width: '100%'
    },
    container: {
        gap: 8,
        alignItems: 'center',
        justifyContent: 'flex-start',
      },
      background: {
        minWidth: 90,
        maxWidth: 90,
        width: 90,
        height: 90,
        flex: 1,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: "center",
        backgroundColor: Colors.OTHERS.SKELETON
      },
      title: {
        width: 80,
        height: 15,
        backgroundColor: Colors.OTHERS.SKELETON,
        borderRadius: 12
      },
})