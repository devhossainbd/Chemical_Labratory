// ============================================================
// Profile screen: user-er info + Logout
// ============================================================
import { useQuery } from '@tanstack/react-query';
import { StyleSheet, View } from 'react-native';
import { Avatar, Button, Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../lib/authStore';
import { supabase } from '../../lib/supabase';

export default function Profile() {
  const theme = useTheme();
  const session = useAuth((s) => s.session);

  const { data: profile } = useQuery({
    queryKey: ['profile', 'full', session?.user.id],
    enabled: !!session,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('profiles').select('full_name, email, role, created_at').eq('id', session!.user.id).single();
      if (error) throw error;
      return data;
    },
  });

  // Logout: session muche jabe, root layout auto login screen-e niye jabe
  const logout = async () => {
    await supabase.auth.signOut();
  };

  const initial = (profile?.full_name || 'U').charAt(0).toUpperCase();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={styles.box}>
        <Avatar.Text size={90} label={initial} style={{ backgroundColor: theme.colors.primary }} />
        <Text variant="headlineSmall" style={{ fontWeight: '700', marginTop: 16 }}>
          {profile?.full_name}
        </Text>
        <Text style={{ opacity: 0.6 }}>{profile?.email}</Text>
        <Text style={{ opacity: 0.6, marginTop: 4 }}>Role: {profile?.role}</Text>

        <Button mode="contained" icon="logout" onPress={logout}
          style={{ marginTop: 32, borderRadius: 12 }} contentStyle={{ paddingVertical: 6 }}>
          Logout
        </Button>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, alignItems: 'center', paddingTop: 48, padding: 24 },
});