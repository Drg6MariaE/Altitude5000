import { useState, type FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { activateAdminSession, validateAdminCredentials } from "../admin/adminAuth";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { PageFrame } from "./PageFrame";
import "../styles/AdminAccessPage.css";

export const AdminAccessPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState("");
  const [accessCode, setAccessCode] = useState("");
  const [error, setError] = useState("");

  const redirectPath = searchParams.get("redirect") || "/admin";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validateAdminCredentials(email, accessCode)) {
      setError("That email or access code is not recognized.");
      return;
    }

    activateAdminSession();
    navigate(redirectPath);
  };

  return (
    <PageFrame
      title="Admin Access"
      subtitle="Email + access code."
    >
      <div className="admin-access-wrap">
        <form className="card admin-access-form" onSubmit={handleSubmit}>
          <Input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Admin email"
            required
          />
          <Input
            value={accessCode}
            onChange={(event) => setAccessCode(event.target.value)}
            placeholder="Access code"
            required
          />
          {error ? <p className="admin-access-error">{error}</p> : null}
          <Button type="submit">Verify Admin Access</Button>
        </form>
      </div>
    </PageFrame>
  );
};
