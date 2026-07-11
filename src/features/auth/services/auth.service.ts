import { supabase } from "@/core/api/supabase";
import type { AuthUser, Session } from "../types";

/**
 * Contract for authentication operations.
 */
export interface IAuthService {
  signIn(input: {
    email?: string;
    phone?: string;
    password: string;
  }): Promise<AuthUser>;

  signUp(input: {
    email?: string;
    phone?: string;
    password: string;
  }): Promise<AuthUser>;

  signOut(): Promise<void>;

  getCurrentUser(): Promise<AuthUser | null>;

  refreshSession(): Promise<Session | null>;
}

class SupabaseAuthService implements IAuthService {
  async signIn(input: {
    email?: string;
    phone?: string;
    password: string;
  }): Promise<AuthUser> {
    const credentials = input.email
      ? {
          email: input.email,
          password: input.password,
        }
      : {
          phone: input.phone!,
          password: input.password,
        };

    const { data, error } = await supabase.auth.signInWithPassword(credentials);

    if (error) throw error;

    return {
      id: data.user.id,
      email: data.user.email ?? null,
      phone: data.user.phone ?? null,
      name: data.user.user_metadata?.name ?? null,
    };
  }

  async signUp(input: {
    email?: string;
    phone?: string;
    password: string;
  }): Promise<AuthUser> {
    const credentials = input.email
      ? {
          email: input.email,
          password: input.password,
        }
      : {
          phone: input.phone!,
          password: input.password,
        };

    const { data, error } = await supabase.auth.signUp(credentials);

    if (error) throw error;

    if (!data.user) {
      throw new Error("User was not created.");
    }

    return {
      id: data.user.id,
      email: data.user.email ?? null,
      phone: data.user.phone ?? null,
      name: data.user.user_metadata?.name ?? null,
    };
  }

  async signOut(): Promise<void> {
    const { error } = await supabase.auth.signOut();

    if (error) throw error;
  }

  async getCurrentUser(): Promise<AuthUser | null> {
    const { data, error } = await supabase.auth.getUser();

    if (error) throw error;

    if (!data.user) {
      return null;
    }

    return {
      id: data.user.id,
      email: data.user.email ?? null,
      phone: data.user.phone ?? null,
      name: data.user.user_metadata?.name ?? null,
    };
  }

  async refreshSession(): Promise<Session | null> {
    const { data, error } = await supabase.auth.refreshSession();

    if (error) throw error;

    if (!data.session) {
      return null;
    }

    return {
      accessToken: data.session.access_token,
      refreshToken: data.session.refresh_token,
      expiresAt: new Date((data.session.expires_at ?? 0) * 1000).toISOString(),
      userId: data.session.user.id,
    };
  }
}

export const authService = new SupabaseAuthService();
