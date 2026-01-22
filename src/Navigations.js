// Navigations.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import GettingStartedPage from './Landings/GettingStarted/Index';
import MobileNumberPage from './Landings/MobileNumber';
import OtpPage from './Landings/Otp';
import HomePage from './Main/Home';
import IsVerified from './Main/IsVerified';

const Stack = createStackNavigator();

const Navigations = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="GettingStarted">
        <Stack.Screen
          name="IsVerified"
          component={IsVerified}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="GettingStarted"
          component={GettingStartedPage}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="MobileNumberPage"
          component={MobileNumberPage}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="OTP"
          component={OtpPage}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Home"
          component={HomePage}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigations;
