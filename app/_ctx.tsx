import { storage } from "@/utils/storage"; // Import the storage wrapper
import { useRouter, useSegments } from "expo-router";
import React, { createContext, ReactNode, useContext, useEffect, useState } from "react";

interface AuthContextType {
  user: string | null;
  isLoading: boolean;
  signIn: (token: string, email: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    loadUser();
  }, []);

  useEffect(() => {
    if (isLoading) return;
    
    const inAuthGroup = segments[0] === '(auth)';
    
    if (!user && !inAuthGroup) {
      router.replace('/(auth)/login');
    } else if (user && inAuthGroup) {
      router.replace('./(app)/');
    }
  }, [user, segments, isLoading]);

  async function loadUser() {
    try {
      const token = await storage.getItem('userToken'); // Changed
      const email = await storage.getItem('userEmail'); // Changed
      if (token && email) {
        setUser(email);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error('Error loading user:', error);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }

  async function signIn(token: string, email: string) {
    try {
      await storage.setItem('userToken', token); // Changed
      await storage.setItem('userEmail', email); // Changed
      setUser(email);
    } catch (error) {
      console.error('Error signing in:', error);
      throw error;
    }
  }

  async function signOut() {
    try {
      await storage.removeItem('userToken'); // Changed
      await storage.removeItem('userEmail'); // Changed
      setUser(null);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
