import { StyleSheet, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import BookTestTemplate from '@/components/templates/labTests/BookTest'
import { useLocalSearchParams } from 'expo-router'
import { useQuery } from '@tanstack/react-query'
import FullScreenLoader from '@/components/global/Loader/FullScreenLoader'
import ErrorFallback from '@/components/global/ErrorFallback'
import { fetchSingleTestById } from '@/services/laboratories.service'

const BookTestHomeCollectionOption = () => {
    const { id } = useLocalSearchParams();
  const result = useQuery({
    queryKey: ["single-lab-test", id],
    queryFn: () => fetchSingleTestById(id as string)
  })

  // if(!result?.isFetching && !result?.isError) {
  //   console.log("test: ", result?.data)
  // }
  return (
    <CustomSafeArea>
         <ScrollView>
          {
            result?.isFetching ? <FullScreenLoader heading=''/> : null
          }
          {
            result?.isError && (
              <ErrorFallback message={result?.error?.message ?? "Something went wrong"}/>
            )
          }
          {!result?.isFetching && !result?.isError && result?.data ? (
            <BookTestTemplate
            homeCollection={!!result?.data?.homeCollectionFee}
            test={result?.data}
            />
          ) : null}
        </ScrollView>
    </CustomSafeArea>
  )
}

export default BookTestHomeCollectionOption

const styles = StyleSheet.create({})