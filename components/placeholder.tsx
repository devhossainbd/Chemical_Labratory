// ============================================================
// Je screen gulo porer phase-e banabo, tader jonno temporary screen
// ============================================================
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { Text, useTheme } from 'react-native-paper';

export default function Placeholder({ title, icon, phase }: { title: string; icon: any; phase: string }) {
  const theme = useTheme();
  return (
    <View style={[styles.box, { backgroundColor: theme.colors.background }]}>
      <Ionicons name={icon} size={64} color={theme.colors.secondary} />
      <Text variant="headlineSmall" style={{ marginTop: 16 }}>{title}</Text>
      <Text style={{ opacity: 0.6, marginTop: 6 }}>{phase} e ei feature ashbe</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});