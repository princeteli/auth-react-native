import React from 'react'
import { StyleSheet } from 'react-native'
import { Text, useTheme } from 'react-native-rapi-ui'

const TabBarText = (props) => {
  const{ isDarkmode }= useTheme()
  return (
    <Text style={{marginBottom:5}}>{props.title}</Text>

  )
}

export default TabBarText

const styles = StyleSheet.create({})