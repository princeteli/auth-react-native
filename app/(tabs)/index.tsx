import { AuthProvider } from '@/src/AuthContext/AuthProvider';
import AppNavigator from '@/src/navigator/AppNavigator';
import { StyleSheet } from 'react-native';
import { ThemeProvider } from "react-native-rapi-ui";

export default function HomeScreen() {
  return (
    <ThemeProvider >
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({

});
