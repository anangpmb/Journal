import { useFonts } from 'expo-font';
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  const [loaded, error] = useFonts({
    'Baloo2': require('../assets/fonts/Baloo2-Medium.ttf'),
  });

  return <SafeAreaProvider>
    <Stack screenOptions={{
      headerShown: false,
      gestureEnabled: false,
      animation: 'fade',
    }} >

      <Stack.Screen name="onboard/index" options={{ headerShown: false, headerBackVisible: true }} />
      <Stack.Screen name="auth/register/index" options={{ headerShown: false, headerBackVisible: true }} />
      <Stack.Screen name="auth/register/create_account" options={{ headerShown: false, headerBackVisible: true }} />
      <Stack.Screen name="auth/register/term_service" options={{ headerShown: false, headerBackVisible: true }} />
       <Stack.Screen name="auth/register/social_account" options={{ headerShown: false, headerBackVisible: true }} />
      <Stack.Screen name="auth/register/modal_guest" options={{
        presentation: 'formSheet',
        sheetAllowedDetents: [0.35],
        gestureEnabled: true,
        animation: 'slide_from_bottom',
        sheetCornerRadius: 50,
        contentStyle: {
          backgroundColor: 'transparent',
        },
        sheetGrabberVisible: true,
      }} />
      <Stack.Screen name="auth/login/index" options={{ headerShown: false, headerBackVisible: true }} />
      <Stack.Screen name="auth/verification/otp_verification" options={{ headerShown: false, headerBackVisible: true }} />
      <Stack.Screen name="auth/setup_account/index" options={{ headerShown: false, headerBackVisible: true }} />
      <Stack.Screen name="auth/setup_account/success" options={{ headerShown: false, headerBackVisible: true }} />

      <Stack.Screen name="auth/forgot_password/forgot_method" options={{ headerShown: false, headerBackVisible: true }} />
      <Stack.Screen name="auth/forgot_password/index" options={{ headerShown: false, headerBackVisible: true }} />
      <Stack.Screen name="auth/forgot_password/reset_password_success_modal" options={{
        presentation: 'formSheet',
        sheetAllowedDetents: [0.35],
        gestureEnabled: true,
        animation: 'slide_from_bottom',
        sheetCornerRadius: 50,
        contentStyle: {
          backgroundColor: 'transparent',
        },
        sheetGrabberVisible: true,
      }} />
    </Stack>
  </SafeAreaProvider>;
}
