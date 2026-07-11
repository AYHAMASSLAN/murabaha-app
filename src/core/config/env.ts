const requireEnv = (name: string): string => {
  const value = process.env[name];

  if (!value || value.trim().length === 0) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
};

/**
 * Type-safe environment configuration for the app.
 */
export const env = {
  /** Supabase project URL. */
  supabaseUrl: requireEnv('EXPO_PUBLIC_SUPABASE_URL'),
  /** Supabase anonymous key. */
  supabaseAnonKey: requireEnv('EXPO_PUBLIC_SUPABASE_ANON_KEY'),
} as const;
