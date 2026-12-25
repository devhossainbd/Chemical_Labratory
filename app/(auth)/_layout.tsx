import { Stack } from 'expo-router';

// Login, Signup, Forgot password - ei 3 ta screen-er group
export default function AuthLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}