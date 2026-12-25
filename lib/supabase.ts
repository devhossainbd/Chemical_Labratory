// ============================================================
// Supabase connection. Ekhane login token SECURE vabe save hoy.
// ============================================================
import { createClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import 'react-native-url-polyfill/auto'; // React Native-e URL support dey

// SecureStore-e ekta value max ~2KB rakha jay, kintu session token boro.
// Tai amra boro value ke choto choto tukrora (chunk) kore save kori.
const CHUNK_SIZE = 1800;

const secureStorage = {
  // Save kora token pora
  async getItem(key: string): Promise<string | null> {
    const countStr = await SecureStore.getItemAsync(`${key}_n`);
    if (!countStr) return null;
    let value = '';
    for (let i = 0; i < Number(countStr); i++) {
      const part = await SecureStore.getItemAsync(`${key}_${i}`);
      if (part === null) return null;
      value += part;
    }
    return value;
  },
  // Token save kora (tukra tukra kore)
  async setItem(key: string, value: string): Promise<void> {
    const oldCount = Number((await SecureStore.getItemAsync(`${key}_n`)) ?? 0);
    const newCount = Math.ceil(value.length / CHUNK_SIZE);
    for (let i = 0; i < newCount; i++) {
      await SecureStore.setItemAsync(`${key}_${i}`, value.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE));
    }
    // purono extra tukra thakle muche fela
    for (let i = newCount; i < oldCount; i++) {
      await SecureStore.deleteItemAsync(`${key}_${i}`);
    }
    await SecureStore.setItemAsync(`${key}_n`, String(newCount));
  },
  // Logout-er somoy token muche fela
  async removeItem(key: string): Promise<void> {
    const count = Number((await SecureStore.getItemAsync(`${key}_n`)) ?? 0);
    for (let i = 0; i < count; i++) {
      await SecureStore.deleteItemAsync(`${key}_${i}`);
    }
    await SecureStore.deleteItemAsync(`${key}_n`);
  },
};

const webStorage = {
  async getItem(key: string): Promise<string | null> {
    return typeof window === 'undefined' ? null : window.localStorage.getItem(key);
  },
  async setItem(key: string, value: string): Promise<void> {
    if (typeof window !== 'undefined') window.localStorage.setItem(key, value);
  },
  async removeItem(key: string): Promise<void> {
    if (typeof window !== 'undefined') window.localStorage.removeItem(key);
  },
};

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    'Missing Supabase configuration. Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY in apps/mobile/.env.',
  );
}

export const supabase = createClient(
  supabaseUrl,
  supabaseKey,
  {
    auth: {
      storage: Platform.OS === 'web' ? webStorage : secureStorage,
      autoRefreshToken: true,   // access token auto renew hobe
      persistSession: true,     // app bondho kore khulleo login thakbe
      detectSessionInUrl: false,
    },
  }
);