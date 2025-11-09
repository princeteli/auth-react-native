import React from 'react';
import { Linking, StyleSheet, View } from 'react-native';
import { Button, Layout, Section, SectionContent, Text, useTheme } from 'react-native-rapi-ui';

const Home = ({ navigation }) => {

  const { isDarkmode, setTheme } = useTheme()

  return (
    <Layout>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', marginHorizontal: 20 }}>
        <Section>
          <SectionContent>
            <Text style={{ textAlign: 'center', fontWeight: 'bold' }}>Component make with rapi UI.</Text>
            <Button
              text='Rapi Docs'
              style={{ marginTop: 10 }}
              status='info'
              onPress={() => {
                Linking.openURL('https://rapi-ui.kikiding.space/docs/')
              }} />

            <Button text='Go To Second Screen'
              style={{ marginTop: 10 }}
              status='primary'
              onPress={() => navigation.navigate('SecondScreen')}
            />
            <Button
              text={isDarkmode ? 'Light Mode' : 'Dark Mode'}
              style={{ marginTop: 10 }}
              status={isDarkmode ? "success" : "danger"}
              onPress={() => {
                if (isDarkmode) {
                  setTheme('light')
                } else {
                  setTheme('dark')
                }
              }}
            />
          </SectionContent>
        </Section>
      </View>
    </Layout>
  )
}

export default Home

const styles = StyleSheet.create({})