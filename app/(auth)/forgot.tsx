// ============================================================
// Forgot Password: email-e reset link pathay
// ============================================================
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import { Button, HelperText, Text, useTheme } from 'react-native-paper';
import { z } from 'zod';
import FormInput from '../../components/FormInput';
import { supabase } from '../../lib/supabase';

const schema = z.object({ email: z.string().email('Apnar email din') });
type Form = z.infer<typeof schema>;

export default function Forgot() {
  const theme = useTheme();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const { control, handleSubmit } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { email: '' },
  });

  const onSubmit = async ({ email }: Form) => {
    setLoading(true);
    setError('');
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim());
    setLoading(false);
    if (error) setError(error.message);
    else setSent(true);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text variant="headlineMedium" style={{ fontWeight: '700', marginBottom: 8 }}>Password Reset</Text>
      <Text style={{ opacity: 0.7, marginBottom: 20 }}>
        Apnar email din. Password reset-er link pathiye dibo.
      </Text>

      {sent ? (
        <Text style={{ color: theme.colors.secondary, marginBottom: 16 }}>
          ✅ Email pathano hoyeche. Inbox (ba Spam) check korun.
        </Text>
      ) : (
        <>
          <FormInput control={control} name="email" label="Email" keyboardType="email-address" />
          <HelperText type="error" visible={!!error}>{error}</HelperText>
          <Button mode="contained" onPress={void handleSubmit(onSubmit)} loading={loading} disabled={loading}
            style={{ borderRadius: 12 }} contentStyle={{ paddingVertical: 6 }}>
            Reset Link Pathan
          </Button>
        </>
      )}

      <Button onPress={() => router.back()} style={{ marginTop: 16 }}>Login-e fire jan</Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
});