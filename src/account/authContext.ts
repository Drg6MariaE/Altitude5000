import { createContext } from "react";

/** How the user signed in. */
export type AuthProviderId = "email" | "google" | "apple";

export interface AccountUser {
  id?: string;
  name: string;
  email: string;
  authProvider: AuthProviderId;
}

export interface AccountAuthContextValue {
  user: AccountUser | null;
  signIn: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signUp: (name: string, email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signInWithGoogle: () => Promise<void>;
  signInWithApple: () => Promise<void>;
  signOut: () => void;
}

export const AccountAuthContext = createContext<AccountAuthContextValue | undefined>(
  undefined
);
