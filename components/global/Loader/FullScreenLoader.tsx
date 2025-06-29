import { StyleSheet, Text, View, ActivityIndicator } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import HeadingAndDescription from '@/components/molecules/auth/HeadingAndDescription'
import TextStyles from '@/constants/TextStyles'
import { Colors } from '@/constants/Colors'

interface FullScreenLoaderProps {
  size?: "small" | "large";
  heading: string;
  loadingText?: string;
  hideLoadingText?: boolean;
  color?: string;
}

const FullScreenLoader = ({
  hideLoadingText = false,
  ...props
}: FullScreenLoaderProps) => {
  return (
    <>
      <View style={styles.container}>
        <HeadingAndDescription heading={props.heading} />
        <View style={{ marginTop: '20%', visibility: 'hidden'}}>
        <View>
          {!hideLoadingText && <Text style={styles.loaderText}>Loading</Text>}
          <View style={styles.loader}>
            <ActivityIndicator
              color={props.color || Colors.GREEN.SIX}
              size={props.size || 256}
            />
          </View>
        </View>
        </View>
      </View>
    </>
  );
};

export default FullScreenLoader;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    flexDirection: 'column',
    minWidth: '100%',
    // backgroundColor: 'red'
    gap: 30
  },
  loaderContainer: {
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
    // flex: 1,
    // marginBottom: 50
  },
  loader: {
    position: "relative",
  },
  loaderText: {
    ...TextStyles.HEADING.LG,
    color: Colors.GREEN.SEVEN,
    fontWeight: "700",
    position: 'absolute',
    top: '40%',
    left: '30%',
    right: 0
  },
});
