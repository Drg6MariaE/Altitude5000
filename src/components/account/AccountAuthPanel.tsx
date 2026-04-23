import { useId, useState, type FormEvent } from "react";
import { Input } from "../ui/Input";
import { useAccountAuth } from "../../account/useAccountAuth";

type AuthMode = "signin" | "register";

function GoogleIcon() {
  return (
    <svg className="account-page__oauth-icon" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg className="account-page__oauth-icon" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="currentColor"
        d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"
      />
    </svg>
  );
}

export function AccountAuthPanel() {
  const { signIn, signUp, signInWithGoogle, signInWithApple } = useAccountAuth();
  const formId = useId();
  const [mode, setMode] = useState<AuthMode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [oauthBusy, setOauthBusy] = useState<"google" | "apple" | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmitSignIn = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await signIn(email, password);
      if (!res.ok) {
        setError(res.error ?? "Sign in failed.");
      }
    } catch {
      setError("Sign in failed unexpectedly.");
    } finally {
      setBusy(false);
    }
  };

  const onSubmitRegister = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setBusy(true);
    try {
      const res = await signUp(name, email, password);
      if (!res.ok) {
        setError(res.error ?? "Could not create account.");
      }
    } catch {
      setError("Could not create account.");
    } finally {
      setBusy(false);
    }
  };

  const onGoogle = async () => {
    setError(null);
    setOauthBusy("google");
    try {
      await signInWithGoogle();
    } catch {
      setError("Google sign-in did not complete. Try again.");
    } finally {
      setOauthBusy(null);
    }
  };

  const onApple = async () => {
    setError(null);
    setOauthBusy("apple");
    try {
      await signInWithApple();
    } catch {
      setError("Apple sign-in did not complete. Try again.");
    } finally {
      setOauthBusy(null);
    }
  };

  return (
    <div className="account-page__auth">
      <div className="account-page__auth-tabs" role="tablist" aria-label="Account access">
        <button
          type="button"
          role="tab"
          id={`${formId}-tab-signin`}
          aria-selected={mode === "signin"}
          className={mode === "signin" ? "account-page__auth-tab is-active" : "account-page__auth-tab"}
          onClick={() => {
            setMode("signin");
            setError(null);
          }}
        >
          Sign in
        </button>
        <button
          type="button"
          role="tab"
          id={`${formId}-tab-register`}
          aria-selected={mode === "register"}
          className={
            mode === "register" ? "account-page__auth-tab is-active" : "account-page__auth-tab"
          }
          onClick={() => {
            setMode("register");
            setError(null);
          }}
        >
          Register
        </button>
      </div>

      {error ? (
        <p className="account-page__auth-error" role="alert">
          {error}
        </p>
      ) : null}

      {mode === "signin" ? (
        <form
          className="account-page__auth-form"
          onSubmit={onSubmitSignIn}
          role="tabpanel"
          aria-labelledby={`${formId}-tab-signin`}
          noValidate
        >
          <label className="account-page__field-label" htmlFor={`${formId}-email-in`}>
            Email
          </label>
          <Input
            id={`${formId}-email-in`}
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
          />
          <label className="account-page__field-label" htmlFor={`${formId}-password-in`}>
            Password
          </label>
          <Input
            id={`${formId}-password-in`}
            type="password"
            name="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
          <button type="submit" className="cart-pill-btn account-page__auth-submit" disabled={busy}>
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
      ) : (
        <form
          className="account-page__auth-form"
          onSubmit={onSubmitRegister}
          role="tabpanel"
          aria-labelledby={`${formId}-tab-register`}
          noValidate
        >
          <label className="account-page__field-label" htmlFor={`${formId}-name`}>
            Full name
          </label>
          <Input
            id={`${formId}-name`}
            name="name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
          <label className="account-page__field-label" htmlFor={`${formId}-email-up`}>
            Email
          </label>
          <Input
            id={`${formId}-email-up`}
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
          />
          <label className="account-page__field-label" htmlFor={`${formId}-password-up`}>
            Password
          </label>
          <Input
            id={`${formId}-password-up`}
            type="password"
            name="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
          />
          <label className="account-page__field-label" htmlFor={`${formId}-confirm`}>
            Confirm password
          </label>
          <Input
            id={`${formId}-confirm`}
            type="password"
            name="confirm"
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Repeat password"
          />
          <button type="submit" className="cart-pill-btn account-page__auth-submit" disabled={busy}>
            {busy ? "Creating account…" : "Create account"}
          </button>
        </form>
      )}

      <div className="account-page__auth-divider" role="separator">
        <span>or continue with</span>
      </div>

      <div className="account-page__oauth">
        <button
          type="button"
          className="account-page__oauth-btn account-page__oauth-btn--google"
          onClick={onGoogle}
          disabled={oauthBusy !== null}
        >
          <GoogleIcon />
          {oauthBusy === "google" ? "Signing in…" : "Continue with Google"}
        </button>
        <button
          type="button"
          className="account-page__oauth-btn account-page__oauth-btn--apple"
          onClick={onApple}
          disabled={oauthBusy !== null}
        >
          <AppleIcon />
          {oauthBusy === "apple" ? "Signing in…" : "Continue with Apple"}
        </button>
      </div>

      <p className="account-page__auth-note">
        Google and Apple fill sample name and email for this storefront experience.
      </p>
    </div>
  );
}
