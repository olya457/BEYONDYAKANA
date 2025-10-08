import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoaderScreen from '../screens/LoaderScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import HomeScreen from '../screens/HomeScreen';
import InformationScreen from '../screens/InformationScreen';
import PopularPlacesScreen from '../screens/PopularPlacesScreen';
import CreateMemoryScreen from '../screens/CreateMemoryScreen';
import SavedPlacesScreen from '../screens/SavedPlacesScreen';
import PlaceDetailsScreen from '../screens/PlaceDetailsScreen';

export type PlaceParam = {
  id: string;
  title: string;
  coords: string;
  description: string;
  heroImage: any;
};

export type RootStackParamList = {
  Loader: undefined;
  Onboarding: undefined;
  Home: undefined;
  Information: undefined;
  PopularPlaces: undefined;
  CreateMemory: undefined;
  SavedPlaces: undefined;
  PlaceDetails: { place: PlaceParam };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator initialRouteName="Loader" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Loader" component={LoaderScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Information" component={InformationScreen} />
      <Stack.Screen name="PopularPlaces" component={PopularPlacesScreen} />
      <Stack.Screen name="CreateMemory" component={CreateMemoryScreen} />
      <Stack.Screen name="SavedPlaces" component={SavedPlacesScreen} />
      <Stack.Screen name="PlaceDetails" component={PlaceDetailsScreen} />
    </Stack.Navigator>
  );
}
