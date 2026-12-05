// import * as SplashScreen from 'expo-splash-screen';
// import { useColorScheme } from 'react-native';


// SplashScreen.preventAutoHideAsync();

// export default function TabLayout() {
//   const colorScheme = useColorScheme();
 


// }
import { Stack } from 'expo-router';

export default function MyLayout() {
  return <Stack screenOptions={{ headerShown: false}} />;

}
