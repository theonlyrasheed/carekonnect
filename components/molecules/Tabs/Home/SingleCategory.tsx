import { StyleSheet, Text, View, Image, ImageSourcePropType } from 'react-native'
import React, { ReactNode } from 'react'
import TextStyles from '@/constants/TextStyles'
import { Href, Link, RelativePathString } from 'expo-router'

const SingleCategory = ({
  backgroundColor,
  title,
  href,
  svg,
  source
}: {
  backgroundColor: string
  title: string
  href: RelativePathString
  svg: ReactNode
  source?: ImageSourcePropType
}) => {
  return (
    <Link href={href as RelativePathString}>
      <View style={styles.container}>
        <View style={[styles.background, {backgroundColor}]}>
          {svg && svg}
          {source && <Image
          source={source}
          style={styles.image}
          />}
        </View>

        <Text style={styles.title}>
          {title.charAt(0).toUpperCase() + title.slice(1)}
        </Text>
      </View>
    </Link>
  )
}

export default SingleCategory

const styles = StyleSheet.create({
  container: {
    gap: 8,
    alignItems: 'center',
    justifyContent: 'flex-start',
    flex: 1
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
  },
  title: {
    ...TextStyles.BODY.LG,
    fontWeight: '500',
    width: '100%',
    textAlign: 'center'
  },
  image: {
    height: 69,
    width: 75,
    borderRadius: 50
  }
})