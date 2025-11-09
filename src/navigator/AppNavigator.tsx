import TabBarIcons from '@/src/Components/TabBarIcons'
import TabBarText from '@/src/Components/TabBarText'
import LoginScreen from '@/src/screens/authScreens/LoginScreen'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { getApps, initializeApp } from 'firebase/app'
import React, { useContext } from 'react'
import { StyleSheet, View } from 'react-native'
import { themeColor, useTheme } from 'react-native-rapi-ui'
import { AuthContext } from '../AuthContext/AuthProvider'
import About from '../screens/About'
import ForgotPassword from '../screens/authScreens/ForgotPassword'
import Register from '../screens/authScreens/Register'
import Home from '../screens/Home'
import Profile from '../screens/Profile'
import SecondScreen from '../screens/SecondScreen'

const stackNavigator = createNativeStackNavigator()
const Tabs = createBottomTabNavigator()

const firebaseConfig = {
  apiKey: "AIzaSyCuHxsrk9pspQs2eNEvQHWcOlKkPLmyYhE",
  authDomain: "reactauth-2db67.firebaseapp.com",
  projectId: "reactauth-2db67",
  storageBucket: "reactauth-2db67.firebasestorage.app",
  messagingSenderId: "252459875545",
  appId: "1:252459875545:web:ff1721d5be89fb1d2892c8",
  measurementId: "G-WXTRK4SZ05"
};



if (getApps().length === 0) {
  initializeApp(firebaseConfig);
}


const mainTabs = () => {
  const isDarkmode = useTheme()

  return (
    <Tabs.Navigator screenOptions={{
      headerShown: false, tabBarStyle: {
        borderTopColor: isDarkmode ? themeColor.dark100 : "white",
        backgroundColor: isDarkmode ? themeColor.dark : "white"
      }
    }}>
      <Tabs.Screen name='Home' component={Home}
        options={{
          tabBarLabel: ({ focused }) => <TabBarText title='Home' />,
          tabBarIcon: ({ focused }) => <TabBarIcons icon={"md-home"} />
        }} />
      <Tabs.Screen name='About' component={About}
        options={{
          tabBarLabel: ({ focused }) => <TabBarText title='About' />,
          tabBarIcon: ({ focused }) => <TabBarIcons icon={"ios-information-circle"} />
        }}
      />
      <Tabs.Screen name='Profile' component={Profile}
        options={{
          tabBarLabel: ({ focused }) => <TabBarText title='Profile' />,
          tabBarIcon: ({ focused }) => <TabBarIcons icon={"person"} />
        }}
      />
    </Tabs.Navigator>
  )
}
const Main = () => {
  return (

    <stackNavigator.Navigator screenOptions={{ headerShown: false }}>
      <stackNavigator.Screen name='MainTabs' component={mainTabs} />
      <stackNavigator.Screen name='SecondScreen' component={SecondScreen} />
    </stackNavigator.Navigator>

  )
}

const AuthStack = createNativeStackNavigator()
const Auth = () => {
  return (
    <AuthStack.Navigator >
      <AuthStack.Screen name='Login' component={LoginScreen}/>
      <AuthStack.Screen name='register' component={Register} />
      <AuthStack.Screen name='ForgotPassword' component={ForgotPassword} />
    </AuthStack.Navigator>
  )
}


const MainNavigator = () => {
  const auth = useContext(AuthContext)
  const user = auth.user
  return (<View>
    {/* {user == null && <Loading />} */}
    {user==false&& <Auth/>}
    {user==true&& <Main/>}
  </View>
  )
}
export default MainNavigator

const styles = StyleSheet.create({})