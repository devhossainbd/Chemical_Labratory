// ============================================================
// Login screen
// ============================================================
import { Ionicons } from '@expo/vector-icons';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'expo-router';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { Button, HelperText, Text, useTheme } from 'react-native-paper';
import { z } from 'zod';
import FormInput from '../../components/FormInput';
import { supabase } from '../../lib/supabase';

// Validation rule: email thik format-e hote hobe, password khali howa jabe na
const schema = z.object({
  email: z.string().email('Sothik email din'),
  password: z.string().min(1, 'Password din'),
});
type Form = z.infer<typeof schema>;

export default function Login() {
  const theme = useTheme();
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const { control, handleSubmit } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  // Login button click korle ei function cholbe
  const onSubmit = async (values: Form) => {
    setLoading(true);
    setServerError('');
    const { error } = await supabase.auth.signInWithPassword({
      email: values.email.trim(),
      password: values.password,
    });
    setLoading(false);
    // Login sofol hole root layout nijei dashboard-e niye jabe
    if (error) {
      setServerError(
        error.message.includes('Email not confirmed')
          ? 'Age email verify korun (inbox check korun).'
          : 'Email ba password vul.'
      );
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={[styles.container, { backgroundColor: theme.colors.background }]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.logoBox}>
          <View style={[styles.logo, { backgroundColor: theme.colors.primary }]}>
            <Ionicons name="flask" size={40} color="#13A89E" />
          </View>
          <Text variant="headlineMedium" style={{ fontWeight: '700', marginTop: 12 }}>ChemLab AI</Text>
          <Text style={{ opacity: 0.6 }}>Laboratory Management</Text>
        </View>

        <FormInput control={control} name="email" label="Email" keyboardType="email-address" />
        <FormInput control={control} name="password" label="Password" secure />

        <HelperText type="error" visible={!!serverError}>{serverError}</HelperText>

        <Button mode="contained" onPress={()=>{void handleSubmit(onSubmit)();}} loading={loading} disabled={loading}
          style={styles.btn} contentStyle={{ paddingVertical: 6 }}>
          Login
        </Button>

        <Link href="./forgot" style={[styles.link, { color: theme.colors.secondary }]}>
          Password bhule gechen?
        </Link>

        <View style={styles.row}>
          <Text>Account nai? </Text>
          <Link href="./signup" style={{ color: theme.colors.secondary, fontWeight: '700' }}>Sign Up</Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  logoBox: { alignItems: 'center', marginBottom: 32 },
  logo: { width: 80, height: 80, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  btn: { marginTop: 8, borderRadius: 12 },
  link: { textAlign: 'center', marginTop: 18, fontWeight: '600' },
  row: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
});