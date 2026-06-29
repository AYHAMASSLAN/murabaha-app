import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { storage } from '../lib/storage';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  error: string | null;
  signIn: (phone: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadSession = async () => {
      try {
        const stored = storage.getString('session');
        if (stored) {
          const parsed = JSON.parse(stored) as Session;
          setSession(parsed);
          setUser(parsed.user ?? null);
        }
      } catch (e) {
        console.error('Failed to parse session', e);
      } finally {
        setLoading(false);
      }
    };

    loadSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(async (_event, newSession) => {
      setSession(newSession ?? null);
      setUser(newSession?.user ?? null);
      if (newSession) {
        try {
          storage.set('session', JSON.stringify(newSession));
        } catch (e) {
          console.error('Failed to persist session', e);
        }
      } else {
        try {
          storage.delete('session');
        } catch (e) {
          // ignore
        }
      }
      setLoading(false);
    });

    return () => {
      // unsubscribe
      try {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        authListener?.subscription?.unsubscribe?.();
      } catch (e) {
        // ignore
      }
    };
  }, []);

  const signIn = async (phone: string) => {
    setLoading(true);
    setError(null);
    try {
      const { error } = await supabase.auth.signInWithOtp({ phone });
      if (error) throw error;
    } catch (err: any) {
      setError(err?.message ?? 'Unknown error');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setUser(null);
      setSession(null);
      try {
        storage.delete('session');
      } catch (e) {
        // ignore
      }
    } catch (err: any) {
      setError(err?.message ?? 'Sign out failed');
    } finally {
      setLoading(false);
    }
  };

  const refreshUser = async () => {
    try {
      const { data } = await supabase.auth.getUser();
      if (data?.user) setUser(data.user);
    } catch (e) {
      console.error('refreshUser failed', e);
    }
  };

  return (
    <AuthContext.Provider value={{ user, session, loading, error, signIn, signOut, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
