import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren
} from "react";

const STORAGE_KEY = "altitude5000-account-auth";

export type AccountAuthProvider = "email" | "google" | "apple";

export interface AccountUser {
  name: string;
  email: string;
  authProvider: AccountAuthProvider;
}

interface StoredSession {
  user: AccountUser;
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

function readSession(): StoredSession | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }
    return JSON.parse(raw) as StoredSession;
  } catch {
    return null;
  }
}

function writeSession(user: AccountUser | null): void {
  if (typeof window === "undefined") {
    return;
  }
  if (!user) {
    window.localStorage.removeItem(STORAGE_KEY);
    return;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ user } satisfies StoredSession));
}

export const AccountAuthProvider = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useState<AccountUser | null>(() => readSession()?.user ?? null);

  useEffect(() => {
    writeSession(user);
  }, [user]);

  const signIn = useCallback(async (email: string, password: string) => {
    const e = email.trim();
    const p = password.trim();
    if (!e || !p) {
      return { ok: false, error: "Enter email and password." };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) {
      return { ok: false, error: "Enter a valid email address." };
    }
    await new Promise((r) => setTimeout(r, 280));
    setUser({
      email: e,
      name: e.split("@")[0].replace(/\./g, " "),
      authProvider: "email"
    });
    return { ok: true };
  }, []);

  const signUp = useCallback(async (name: string, email: string, password: string) => {
    const n = name.trim();
    const e = email.trim();
    const p = password.trim();
    if (!n || !e || !p) {
      return { ok: false, error: "Fill in name, email, and password." };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) {
      return { ok: false, error: "Enter a valid email address." };
    }
    if (p.length < 6) {
      return { ok: false, error: "Use at least 6 characters for the password." };
    }
    await new Promise((r) => setTimeout(r, 320));
    setUser({
      name: n,
      email: e,
      authProvider: "email"
    });
    return { ok: true };
  }, []);

  const signInWithGoogle = useCallback(async () => {
    await new Promise((r) => setTimeout(r, 400));
    setUser({
      name: "Alexandra M.",
      email: "alexandra@gmail.com",
      authProvider: "google"
    });
  }, []);

  const signInWithApple = useCallback(async () => {
    await new Promise((r) => setTimeout(r, 400));
    setUser({
      name: "Alexandra M.",
      email: "alexandra@privaterelay.appleid.com",
      authProvider: "apple"
    });
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo<AccountAuthContextValue>(
    () => ({
      user,
      signIn,
      signUp,
      signInWithGoogle,
      signInWithApple,
      signOut
    }),
    [user, signIn, signUp, signInWithGoogle, signInWithApple, signOut]
  );

  return (
    <AccountAuthContext.Provider value={value}>{children}</AccountAuthContext.Provider>
  );
};
