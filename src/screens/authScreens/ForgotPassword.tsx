import React from 'react';
import { KeyboardAvoidingView, TouchableOpacity, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { Button, Layout, Text, TextInput, themeColor, useTheme } from 'react-native-rapi-ui';

const ForgotPassword = ({ navigation }) => {

  const { isDarkmode, setTheme } = useTheme()

  return (
    <KeyboardAvoidingView behavior='height' enabled>
      <Layout>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
        >
          <View
            style={{
              flex: 3,
              paddingHorizontal: 20,
              paddingBottom: 20,
              backgroundColor: isDarkmode ? themeColor.dark : themeColor.white
            }}
          ><Text
            style={{
              alignSelf: "center",
              padding: 30
            }}
          >Forgot Password</Text>
            <Text>Email</Text>
            <TextInput placeholder='Enter Your Email ' />


            <Button style={{ marginTop: 20 }} text='Reset Password' />
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 15
              }}
            >
              <Text size='md'>Don't have an account?</Text>
              <TouchableOpacity onPress={() => navigation.navigate('register')}><Text size='md' fontWeight='bold'> Sign Up</Text></TouchableOpacity>




            </View>
            <TouchableOpacity style={{ alignSelf: 'center', marginTop: 10 }} onPress={() => navigation.navigate('ForgotPassword')}><Text size='md' fontWeight='bold'>Forgot Password</Text></TouchableOpacity>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 30
              }}
            >
              <TouchableOpacity onPress={() => {
                isDarkmode ? setTheme('light') : setTheme('dark')
              }}><Text size='md' style={{ marginLeft: 5 }}>
                  {isDarkmode ? 'Light Mode' : 'Dark Mode'}
                </Text>
              </TouchableOpacity>

            </View>



          </View>
        </ScrollView>
      </Layout>
    </KeyboardAvoidingView>
  )
}

export default ForgotPassword
