// ============================================================
// Sign Up screen
// Fields: Full Name, Email, Password, Confirm Password, Terms
// ============================================================
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Checkbox, HelperText, Text, useTheme } from 'react-native-paper';
import { z } from 'zod';
import FormInput from '../../components/FormInput';
import { supabase } from '../../lib/supabase';

// Strong password rule + confirm password milte hobe + terms accept korte hobe
const schema = z.object({
  fullName: z.string().min(3, 'Komporkhe 3 okkor'),
  email: z.string().email('Sothik email din'),
  password: z.string()
    .min(8, 'Komporkhe 8 okkor')
    .regex(/[A-Z]/, 'Ekta boro hater okkor (A-Z) dorkar')
    .regex(/[a-z]/, 'Ekta choto hater okkor (a-z) dorkar')
    .regex(/[0-9]/, 'Ekta number dorkar')
    .regex(/[^A-Za-z0-9]/, 'Ekta symbol dorkar (@, #, ! ...)'),
  confirmPassword: z.string(),
  terms: z.boolean().refine((v) => v === true, 'Terms accept korte hobe'),
}).refine((d) => d.password === d.confirmPassword, {
  message: 'Password mile ni',
  path: ['confirmPassword'],
});
type Form = z.infer<typeof schema>;
// Sign Up screen

export default function Signup() {
  const theme = useTheme();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [done, setDone] = useState(false); // sign up sofol hole true

  const { control, handleSubmit } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { fullName: '', email: '', password: '', confirmPassword: '', terms: false },
  });

  const onSubmit = async (v: Form) => {
    setLoading(true);
    setServerError('');
    const { data, error } = await supabase.auth.signUp({
      email: v.email.trim(),
      password: v.password,
      options: { data: { full_name: v.fullName.trim() } }, // eta trigger diye profiles table-e jabe
    });
    setLoading(false);

    if (error) {
      setServerError(error.message);
    } else if (data.user && data.user.identities?.length === 0) {
      // Ei email diye age thekei account ache
      setServerError('Ei email diye account agei ache.');
    } else {
      setDone(true);
    }
  };

  // Sign up sofol hole confirmation screen
  if (done) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background, alignItems: 'center' }]}>
        <Text variant="headlineSmall" style={{ fontWeight: '700', textAlign: 'center' }}>
          Registration sofol! 🎉
        </Text>
        <Text style={{ textAlign: 'center', marginVertical: 16, opacity: 0.7 }}>
          Apnar email-e verification link pathano hoyeche. Link-e click kore email verify korun, tarpor login korun.
        </Text>
        <Button mode="contained" onPress={() => router.replace('./login')}>Login-e jan</Button>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={[styles.container, { backgroundColor: theme.colors.background }]}
        keyboardShouldPersistTaps="handled">
        <Text variant="headlineMedium" style={{ fontWeight: '700', marginBottom: 20 }}>Account toiri korun</Text>

        <FormInput control={control} name="fullName" label="Full Name" />
        <FormInput control={control} name="email" label="Email" keyboardType="email-address"/>
        <FormInput control={control} name="password" label="Password" secure />
        <FormInput control={control} name="confirmPassword" label="Confirm Password" secure />

        {/* Terms checkbox */}
        <Controller
          control={control}
          name="terms"
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Checkbox status={value ? 'checked' : 'unchecked'} onPress={() => onChange(!value)} />
                <Text style={{ flex: 1 }}>Ami Terms and Conditions-e raji</Text>
              </View>
              <HelperText type="error" visible={!!error}>{error?.message}</HelperText>
            </View>
          )}
        />

        <HelperText type="error" visible={!!serverError}>{serverError}</HelperText>

      <Button
  mode="contained"
  onPress={() => {
    void handleSubmit(onSubmit, (errors) => {
      const firstError = Object.values(errors)[0]?.message;
      setServerError(firstError ? String(firstError) : 'Form validation failed');
    })();
  }}
  loading={loading}
  disabled={loading}
  style={styles.btn}
  contentStyle={{ paddingVertical: 6 }}
>
  Sign Up
</Button>

        <View style={styles.row}>
          <Text>Agei account ache? </Text>
          <Link href="./login" style={{ color: theme.colors.secondary, fontWeight: '700' }}>Login</Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// Styles
const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  btn: { marginTop: 8, borderRadius: 12 },
  row: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
});


