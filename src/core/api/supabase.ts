import { createClient } from "@supabase/supabase-js";
import { env } from "../config/env";

/**
 * Shared Supabase client.
 */
export const supabase = createClient(env.supabaseUrl, env.supabaseAnonKey);
