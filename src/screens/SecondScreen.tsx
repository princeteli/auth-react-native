import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Layout, Text, themeColor, TopNav, useTheme } from 'react-native-rapi-ui';

const SecondScreen = ({ navigation }) => {

  const { isDarkmode, setTheme } = useTheme()

  return (
    <Layout>
      <TopNav middleContent="Second Screen"
        leftContent={
          <Ionicons name="chevron-back" size={20} color={isDarkmode ? themeColor.white100 : themeColor.dark} />
        }
        leftAction={()=>{
          navigation.goBack()
        }}
        rightContent={
          <Ionicons name={isDarkmode ? 'sunny' : 'moon'} size={20} color={isDarkmode ? themeColor.white : themeColor.dark} />
        }
        rightAction={() => {
          if (isDarkmode) {
            setTheme('light')
          } else {
            setTheme('dark')
          }
        }}
      />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text>SecondScreen</Text>
      </View>
    </Layout>
  )
}

export default SecondScreen

const styles = StyleSheet.create({})