// ============================================================
// Home Dashboard: welcome message, search bar, module cards
// ============================================================
import React, { useState } from 'react';
import type { ComponentProps } from 'react';
import { ScrollView, View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Searchbar, useTheme, Snackbar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/authStore';

// Dashboard-er card list. Prottek card ekta module.
const MODULES = [
  { title: 'AI Assistant', icon: 'sparkles', phase: 'Phase 5' },
  { title: 'SOP & Chemical Test', icon: 'flask', phase: 'Phase 3' },
  { title: 'TDS', icon: 'document-attach', phase: 'Phase 3' },
  { title: 'MSDS / SDS', icon: 'warning', phase: 'Phase 3' },
  { title: 'Chemical Inventory', icon: 'cube', phase: 'Phase 6' },
  { title: 'Documents', icon: 'folder-open', phase: 'Phase 3' },
  { title: 'Reports', icon: 'bar-chart', phase: 'Phase 6' },
] satisfies ReadonlyArray<{
  title: string;
  icon: ComponentProps<typeof Ionicons>['name'];
  phase: string;
}>;

export default function Home() {
  const theme = useTheme();
  const session = useAuth((s) => s.session);
  const [snack, setSnack] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Database theke nijer profile ana (RLS-er karone shudhu nijerti-ii ashbe)
  const { data: profile, isLoading: isProfileLoading, isError: isProfileError } = useQuery({
    queryKey: ['profile', 'home', session?.user.id],
    enabled: !!session,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('profiles').select('full_name').eq('id', session!.user.id).single();
      if (error) throw error;
      return data;
    },
  });

  const name = isProfileLoading ? '...' : isProfileError ? 'User' : profile?.full_name || 'User';

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Welcome */}
        <Text variant="bodyLarge" style={{ opacity: 0.6 }}>Swagatam,</Text>
        <Text variant="headlineMedium" style={{ fontWeight: '700', marginBottom: 16 }}>{name} 👋</Text>
        {isProfileError && (
          <Text style={{ color: theme.colors.error, marginBottom: 12 }}>
            Profile load kora jay ni.
          </Text>
        )}

        {/* Global search bar (ekhon shudhu UI, Phase 4-e kaj korbe) */}
        <Searchbar
          placeholder="Chemical, SOP, TDS khujun..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={() => setSnack('Global Search Phase 4-e ashbe')}
          style={{ marginBottom: 20 }}
        />

        {/* Module cards */}
        <View style={styles.grid}>
          {MODULES.map((m) => (
            <TouchableOpacity
              key={m.title}
              style={[styles.card, { backgroundColor: theme.colors.surface }]}
              onPress={() => setSnack(`${m.title} ${m.phase}-e ashbe`)}
            >
              <View style={[styles.iconBox, { backgroundColor: theme.colors.secondaryContainer }]}>
                <Ionicons name={m.icon} size={26} color={theme.colors.secondary} />
              </View>
              <Text style={{ fontWeight: '600', marginTop: 10 }}>{m.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recent section (Phase 3 theke real data ashbe) */}
        <Text variant="titleMedium" style={{ fontWeight: '700', marginTop: 28 }}>Recent Documents</Text>
        <Text style={{ opacity: 0.5, marginTop: 6 }}>Ekhono kono document upload kora hoy ni.</Text>

        <Text variant="titleMedium" style={{ fontWeight: '700', marginTop: 24 }}>Inventory Alerts</Text>
        <Text style={{ opacity: 0.5, marginTop: 6 }}>Kono alert nai.</Text>
      </ScrollView>

      <Snackbar visible={!!snack} onDismiss={() => setSnack('')} duration={2000}>{snack}</Snackbar>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: {
    width: '48%', borderRadius: 16, padding: 16, marginBottom: 14,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8,
  },
  iconBox: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
});